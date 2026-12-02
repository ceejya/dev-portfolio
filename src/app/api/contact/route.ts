import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactMessage = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

function hasSameOrigin(origin: string, request: Request) {
  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(request.url);
    const hosts = [
      request.headers.get("host"),
      request.headers.get("x-forwarded-host"),
      requestUrl.host,
    ]
      .filter((value): value is string => Boolean(value))
      .flatMap((value) => value.split(","))
      .map((value) => value.trim().toLowerCase());
    const protocols = [
      request.headers.get("x-forwarded-proto"),
      requestUrl.protocol.slice(0, -1),
    ]
      .filter((value): value is string => Boolean(value))
      .flatMap((value) => value.split(","))
      .map((value) => `${value.trim().replace(/:$/, "")}:`);
    return hosts.includes(originUrl.host.toLowerCase()) && protocols.includes(originUrl.protocol);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && !hasSameOrigin(origin, request)) {
    return jsonError("The request origin did not match this site. Refresh the page and try again.", 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonError("Send the form using the supported format.", 415);
  }

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return jsonError("The form data could not be read. Please try again.", 400);
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonError("The form data could not be read. Please try again.", 400);
  }
  const body = parsed as ContactMessage;

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100 || /[\r\n]/.test(name)) {
    return jsonError("Enter a name of 1–100 characters.", 400);
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonError("Enter a valid email address.", 400);
  }

  if (message.length < 10 || message.length > 4000) {
    return jsonError("Your message must be between 10 and 4,000 characters.", 400);
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (!emailUser || !emailPass) {
    return jsonError("Email delivery is not configured yet. Please email directly.", 503);
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: emailUser, pass: emailPass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  try {
    await transporter.sendMail({
      from: { name: "Portfolio Contact", address: emailUser },
      to: emailUser,
      replyTo: { name, address: email },
      subject: "New portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch {
    return jsonError("Your message could not be sent right now. Please email directly.", 502);
  }

  return Response.json({ ok: true });
}
