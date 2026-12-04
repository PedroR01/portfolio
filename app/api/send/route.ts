import { NextRequest, NextResponse } from "next/server";
import { sendEmail, escapeHtml } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS = { name: 50, email: 70, message: 1500 } as const;

type ContactPayload = { name: string; email: string; message: string };

function isNonEmptyString(value: unknown): value is string {
    return typeof value === "string" && value.trim().length > 0;
}

/**
 * Valida tipo, presencia y longitud de cada campo. Sin el chequeo de tipo, un
 * payload como `{ "name": ["x"] }` superaba la validación de longitud.
 */
function parseContactPayload(body: unknown): ContactPayload | null {
    if (typeof body !== "object" || body === null) return null;
    const { name, email, message } = body as Record<string, unknown>;
    if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(message)) {
        return null;
    }
    return { name: name.trim(), email: email.trim(), message: message.trim() };
}

export async function POST(req: NextRequest) {
    try {
        // 1) Resolver IP
        const forwardedFor = req.headers.get("x-forwarded-for");
        const ip =
            forwardedFor?.split(",")[0]?.trim() ||
            req.headers.get("x-real-ip") ||
            "unknown";
        // 2) Aplicar rate limit (3 intentos por minuto por IP)
        const limited = isRateLimited(ip, { limit: 3, windowMs: 60_000 });
        if (limited) {
            return NextResponse.json(
                { error: "Too many requests. Please wait before trying again." },
                {
                    status: 429,
                    headers: { "Retry-After": "60" },
                }
            );
        }

        const contentType = req.headers.get("content-type");

        if (!contentType?.includes("application/json")) {
            return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 415 });
        }

        const payload = parseContactPayload(await req.json());

        /// Validaciones
        if (!payload) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const { name, email, message } = payload;

        if (
            name.length > MAX_LENGTHS.name ||
            email.length > MAX_LENGTHS.email ||
            message.length > MAX_LENGTHS.message
        ) {
            return NextResponse.json({ error: "Field too long" }, { status: 400 });
        }

        if (!EMAIL_REGEX.test(email)) {
            return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
        }
        ///

        // El asunto y la parte de texto plano no se escapan como HTML: nodemailer
        // codifica las cabeceras y el texto plano no se interpreta. Solo la parte
        // HTML necesita escapeHtml.
        const result = await sendEmail({
            to: process.env.EMAIL_TO ?? "probinet01@gmail.com",
            replyTo: email,
            subject: `Mensaje Portfolio - ${name}`,
            text: `Nuevo mensaje de ${name} - ${email}\n\n${message}`,
            html: `
   <h2>Nuevo mensaje</h2>
    <p><strong>Nombre:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
     <p>${escapeHtml(message)}</p>
   `,
        });

        if (!result.success) {
            return NextResponse.json(
                { error: "Failed to send email" },
                { status: 500 }
            );
        }

        return NextResponse.json({ message: "Email sent successfully" });
    } catch {
        return NextResponse.json(
            { error: "Invalid request" },
            { status: 400 }
        );
    }
}
