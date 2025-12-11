'use server'

import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactEmail(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const category = formData.get('category') as string
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string

  if (!name || !email || !message || !subject) {
    return { error: 'Por favor completa todos los campos requeridos.' }
  }

  try {
    const data = await resend.emails.send({
      from: 'Handcraft Web <onboarding@resend.dev>',
      to: ['lm.medinam1@gmail.com'],
      replyTo: email,
      subject: `[Handcraft] Nuevo mensaje: ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Nuevo Mensaje de Contacto</title>
          </head>
          <body style="background-color: #fefcf8; font-family: 'Georgia', 'Times New Roman', serif; margin: 0; padding: 40px 0;">
            
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e8e2d8; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
              
              <div style="background-color: #ffffff; padding: 30px 24px; text-align: center; border-bottom: 4px solid #8b5a3c;">
                <img 
                  src="https://drive.google.com/uc?export=view&id=1V45UPHKoVNdJLChtawtH0KYj6Y7u9uIm" 
                  alt="Handcraft Logo" 
                  style="width: 120px; height: auto; display: block; margin: 0 auto;" 
                />
              </div>

              <div style="padding: 32px 24px;">
                <h2 style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #3c2e26; margin-top: 0; font-size: 22px; text-align: center; margin-bottom: 24px; letter-spacing: -0.5px;">
                  ¡Tienes un nuevo mensaje!
                </h2>
                
                <div style="background-color: #f9f6f1; padding: 24px; border-radius: 8px; margin-bottom: 24px; border: 1px solid #e8e2d8;">
                  <table style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 8px 0; color: #8b5a3c; font-weight: bold; width: 100px; vertical-align: top; font-family: 'Helvetica Neue', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">De:</td>
                      <td style="padding: 8px 0; color: #3c2e26; font-size: 16px;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #8b5a3c; font-weight: bold; vertical-align: top; font-family: 'Helvetica Neue', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Email:</td>
                      <td style="padding: 8px 0; color: #3c2e26; font-size: 16px;">
                        <a href="mailto:${email}" style="color: #3c2e26; text-decoration: underline;">${email}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #8b5a3c; font-weight: bold; vertical-align: top; font-family: 'Helvetica Neue', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Asunto:</td>
                      <td style="padding: 8px 0; color: #3c2e26; font-size: 16px;">${subject}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #8b5a3c; font-weight: bold; vertical-align: top; font-family: 'Helvetica Neue', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Categoría:</td>
                      <td style="padding: 8px 0; color: #3c2e26; font-size: 16px; text-transform: capitalize;">${category}</td>
                    </tr>
                  </table>
                </div>

                <p style="color: #8b5a3c; font-weight: bold; margin-bottom: 12px; font-family: 'Helvetica Neue', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Mensaje:</p>
                <div style="background-color: #ffffff; border: 1px solid #e8e2d8; padding: 24px; border-radius: 8px; color: #4a4a4a; line-height: 1.8; font-size: 16px;">
                  ${message.replace(/\n/g, '<br>')}
                </div>

                <div style="margin-top: 32px; text-align: center;">
                  <a href="mailto:${email}?subject=Re: ${subject}" style="background-color: #8b5a3c; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; display: inline-block; font-family: 'Helvetica Neue', sans-serif; box-shadow: 0 4px 6px rgba(139, 90, 60, 0.2);">
                    Responder al Cliente
                  </a>
                </div>
              </div>

              <div style="background-color: #f4f1eb; padding: 24px; text-align: center; font-size: 13px; color: #888; border-top: 1px solid #e8e2d8; font-family: 'Helvetica Neue', sans-serif;">
                <p style="margin: 0;">Mensaje enviado desde el formulario web de Handcraft.</p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (data.error) {
      return { error: data.error.message }
    }

    return { success: true, id: data.data?.id }
  } catch (error) {
    return { error: 'Error interno al enviar el correo.' }
  }
}