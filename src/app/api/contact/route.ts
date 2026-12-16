import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/siteContent";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  botcheck?: boolean | string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    if (body.botcheck) {
      return NextResponse.json({ ok: true, mode: "ignored" });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const service = (body.service || "").trim();
    const message = (body.message || "").trim();

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, work email, service, and requirement." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const formattedText = [
      `New PrimeLayer IT & AI Inquiry`,
      `--------------------------------`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone / WhatsApp: ${phone}` : null,
      `Service: ${service}`,
      ``,
      `Requirement:`,
      message,
    ]
      .filter(Boolean)
      .join("\n");

    const targetEmail = process.env.SMTP_TO || SITE_CONFIG.email;
    const subject = `New PrimeLayer Inquiry: ${service} (${name})`;

    // Option 1: Direct SMTP via Nodemailer
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: `"PrimeLayer Website" <${smtpUser}>`,
        to: targetEmail,
        replyTo: email,
        subject,
        text: formattedText,
      });

      return NextResponse.json({
        ok: true,
        mode: "smtp",
        message: "Thank you! Your email inquiry has been delivered. We will contact you shortly.",
      });
    }

    // Option 2: Web3Forms server-side forwarding
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3Key && web3Key !== "YOUR_ACCESS_KEY_HERE") {
      const formRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: "PrimeLayer IT & AI Website",
          name,
          email,
          phone: phone || "Not provided",
          service,
          message,
        }),
      });

      const formJson = (await formRes.json()) as { success?: boolean; message?: string };
      if (formJson.success) {
        return NextResponse.json({
          ok: true,
          mode: "web3forms",
          message: "Thank you! Your inquiry has been sent. We will contact you shortly.",
        });
      }
    }

    // Option 3: Out-of-the-box mailto fallback when SMTP/Web3Forms env vars are not set yet
    const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(formattedText)}`;

    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      mailtoUrl,
      formattedText,
      message: `Opening your email app to send to ${targetEmail} — or click below to copy or send via WhatsApp.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unable to process your inquiry right now. Please email ${SITE_CONFIG.email} or connect on WhatsApp.`,
      },
      { status: 500 }
    );
  }
}
