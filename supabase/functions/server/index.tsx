import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-c0ac528e/health", (c) => {
  return c.json({ status: "ok" });
});

// Contact form endpoint - sends email via Resend
app.post("/make-server-c0ac528e/contact", async (c) => {
  try {
    const { name, company, email, phone, message } = await c.req.json();

    if (!name || !email || !message) {
      return c.json({ error: "Faltan campos obligatorios: nombre, email y mensaje son requeridos." }, 400);
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.log("Error: RESEND_API_KEY not configured");
      return c.json({ error: "El servicio de email no está configurado." }, 500);
    }

    const emailBody = `
Nuevo mensaje de contacto desde la landing page:

Nombre: ${name}
Empresa: ${company || "No especificada"}
Email: ${email}
Teléfono: ${phone || "No especificado"}

Mensaje:
${message}
    `.trim();

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "Formulario Web <onboarding@resend.dev>",
        to: ["martin.juhal91@gmail.com"],
        subject: `Nuevo mensaje de contacto - ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #63cc63; border-bottom: 2px solid #63cc63; padding-bottom: 10px;">Nuevo mensaje de contacto</h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 8px 12px; font-weight: bold; color: #333; width: 120px;">Nombre:</td>
                <td style="padding: 8px 12px; color: #555;">${name}</td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 8px 12px; font-weight: bold; color: #333;">Empresa:</td>
                <td style="padding: 8px 12px; color: #555;">${company || "No especificada"}</td>
              </tr>
              <tr>
                <td style="padding: 8px 12px; font-weight: bold; color: #333;">Email:</td>
                <td style="padding: 8px 12px; color: #555;"><a href="mailto:${email}" style="color: #63cc63;">${email}</a></td>
              </tr>
              <tr style="background: #f9f9f9;">
                <td style="padding: 8px 12px; font-weight: bold; color: #333;">Teléfono:</td>
                <td style="padding: 8px 12px; color: #555;">${phone || "No especificado"}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-left: 4px solid #63cc63; border-radius: 4px;">
              <p style="margin: 0 0 8px 0; font-weight: bold; color: #333;">Mensaje:</p>
              <p style="margin: 0; color: #555; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 24px; font-size: 12px; color: #999;">Enviado desde el formulario de contacto de la landing page.</p>
          </div>
        `,
      }),
    });

    if (!resendResponse.ok) {
      const resendError = await resendResponse.text();
      console.log(`Resend API error (${resendResponse.status}): ${resendError}`);
      return c.json({ error: `Error al enviar email vía Resend: ${resendError}` }, 500);
    }

    const result = await resendResponse.json();
    console.log("Email sent successfully via Resend:", result);

    // Also store the message in KV for record-keeping
    const messageId = `contact_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    await kv.set(messageId, JSON.stringify({ name, company, email, phone, message, sentAt: new Date().toISOString() }));

    return c.json({ success: true, message: "Mensaje enviado correctamente." });
  } catch (err) {
    console.log(`Contact form error: ${err}`);
    return c.json({ error: `Error interno al procesar el formulario de contacto: ${err}` }, 500);
  }
});

Deno.serve(app.fetch);