import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const rateLimitStore = new Map();

const allowedInquiries = [
  "Executive Search",
  "Leadership Advisory",
  "Leadership Recruiting",
  "Workforce Planning",
  "Interim Leadership",
  "Career Opportunity",
  "General Inquiry",
];

function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now - record.startTime > RATE_LIMIT_WINDOW) {
    rateLimitStore.set(ip, {
      startTime: now,
      count: 1,
    });

    return false;
  }

  if (record.count >= MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";

  return value.trim().slice(0, maxLength);
}

export async function POST(request) {
  try {
    // 1. Validate request origin
    const origin = request.headers.get("origin");

    if (origin) {
      let originHost;

      try {
        originHost = new URL(origin).hostname;
      } catch {
        return NextResponse.json(
          { message: "Invalid request origin." },
          { status: 403 },
        );
      }

      const allowedHosts = [
        "credoetalent.com",
        "www.credoetalent.com",
        "localhost",
        "127.0.0.1",
      ];

      if (!allowedHosts.includes(originHost)) {
        return NextResponse.json(
          { message: "Request not allowed." },
          { status: 403 },
        );
      }
    }

    // 2. Rate limiting
    const ip = getClientIp(request);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          message:
            "Too many submissions. Please wait a few minutes and try again.",
        },
        { status: 429 },
      );
    }

    // 3. Read form data
    const data = await request.json();

    // 4. Honeypot spam protection
    // Real visitors should leave this hidden field empty.
    if (data.website) {
      return NextResponse.json({
        success: true,
        message: "Thank you. Your message has been received.",
      });
    }

    // 5. Sanitize form data
    const fullName = cleanText(data.fullName, 120);
    const email = cleanText(data.email, 254).toLowerCase();
    const company = cleanText(data.company, 150);
    const inquiry = cleanText(data.inquiry, 80);
    const message = cleanText(data.message, 5000);
    const consent = data.consent === true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 6. Validate required fields
    if (
      !fullName ||
      !emailPattern.test(email) ||
      !allowedInquiries.includes(inquiry) ||
      message.length < 10 ||
      !consent
    ) {
      return NextResponse.json(
        {
          message: "Please check the form fields and try again.",
        },
        { status: 400 },
      );
    }

    // 7. Check Resend API key
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");

      return NextResponse.json(
        {
          message: "Email service is temporarily unavailable.",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);

    // 8. Send the website inquiry to Andre
    const { data: emailData, error } = await resend.emails.send({
      from: "Credoe Website <contact@credoetalent.com>",
      to: ["adyer@credoetalent.com"],
      replyTo: email,
      subject: `Website inquiry: ${inquiry}`,
      text: [
        "New website inquiry received.",
        "",
        `Name: ${fullName}`,
        `Work email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `Inquiry type: ${inquiry}`,
        "",
        "Message:",
        message,
        "",
        "Consent: Visitor agreed to be contacted.",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend inquiry email error:", error);

      return NextResponse.json(
        {
          message: "We couldn't send your message. Please try again.",
        },
        { status: 500 },
      );
    }

    // 9. Send confirmation email to the visitor
    const { data: confirmationData, error: confirmationError } =
      await resend.emails.send({
        from: "Credoe Talent <contact@credoetalent.com>",
        to: [email],
        replyTo: "adyer@credoetalent.com",
        subject: "We've received your inquiry | Credoe Talent",
        text: [
          `Hi ${fullName},`,
          "",
          "Thank you for contacting Credoe Talent Solutions.",
          "",
          "We've successfully received your message, and our team will review your inquiry.",
          "",
          "If further information is needed, we'll reach out to you.",
          "",
          "Thank you for your interest in Credoe Talent Solutions.",
          "",
          "Best regards,",
          "Credoe Talent Solutions",
          "https://www.credoetalent.com",
        ].join("\n"),
      });

    // 10. Log confirmation errors without losing the original inquiry
    if (confirmationError) {
      console.error("Visitor confirmation email error:", confirmationError);
    }

    // 11. Return submission status
    return NextResponse.json({
      success: true,
      message: confirmationError
        ? "Your inquiry has been received, but we couldn't send the confirmation email."
        : "Thank you. Your message has been sent successfully. A confirmation email has also been sent to your inbox.",
      emailId: emailData?.id || null,
      confirmationEmailSent: !confirmationError,
      confirmationEmailId: confirmationData?.id || null,
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        message: "Something went wrong. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
