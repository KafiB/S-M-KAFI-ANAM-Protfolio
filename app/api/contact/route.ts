import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, email, phone, service, timeline, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #111; color: #fff; border-radius: 12px; overflow: hidden;">
      <div style="background: #FD6F00; padding: 24px 32px;">
        <h1 style="margin:0; color:#fff; font-size:22px;">New Contact Form Submission</h1>
        <p style="margin:6px 0 0; color:rgba(255,255,255,0.8); font-size:14px;">From your portfolio website</p>
      </div>
      <div style="padding: 32px;">
        <table style="width:100%; border-collapse:collapse;">
          ${[
            ["Name", name],
            ["Email", email],
            ["Phone", phone || "—"],
            ["Service", service || "—"],
            ["Timeline", timeline || "—"],
          ].map(([label, value]) => `
            <tr>
              <td style="padding:10px 0; color:#888; font-size:13px; width:130px; vertical-align:top;">${label}</td>
              <td style="padding:10px 0; color:#fff; font-size:14px; font-weight:600;">${value}</td>
            </tr>
          `).join("")}
        </table>
        <hr style="border:none; border-top:1px solid rgba(255,255,255,0.08); margin:20px 0;" />
        <p style="color:#888; font-size:13px; margin:0 0 8px;">Message</p>
        <p style="color:#fff; font-size:15px; line-height:1.7; margin:0; background:rgba(255,255,255,0.04); padding:16px; border-radius:8px; border-left:3px solid #FD6F00;">${message}</p>
      </div>
      <div style="padding:16px 32px; background:rgba(255,255,255,0.03); font-size:12px; color:#555; text-align:center;">
        Sent from smkafianam.com
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: "smkafianam@gmail.com",
    replyTo: email,
    subject: `New message from ${name} — ${service || "Portfolio"}`,
    html,
  });

  return NextResponse.json({ ok: true });
}