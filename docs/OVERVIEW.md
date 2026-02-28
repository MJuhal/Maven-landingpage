# Landing Page - Overview del Proyecto

## Descripcion General

Landing page single-page construida con **React**, **Tailwind CSS v4**, y componentes importados desde **Figma**. La app presenta los servicios de una agencia/estudio digital, con navegacion fluida por secciones, animaciones sutiles y un formulario de contacto funcional con envio de emails.

## Stack Tecnologico

- **Frontend:** React + TypeScript + Tailwind CSS v4
- **Backend:** Supabase Edge Functions (Hono server, Deno runtime)
- **Email:** Resend API (remitente de prueba: `onboarding@resend.dev`)
- **Persistencia:** Supabase KV Store (copia de mensajes de contacto)
- **Librerias:** lucide-react (iconos), motion (animaciones), sonner (toasts)

## Estructura de Archivos

```
src/
  app/
    App.tsx                    # Componente principal, orquesta todas las secciones
    components/
      Navbar.tsx               # Navbar sticky (fixed top-0, z-index alto)
      Contact.tsx              # Formulario de contacto con validacion
      figma/
        ImageWithFallback.tsx  # Componente auxiliar para imagenes
      ui/                      # Componentes UI base
  imports/
    HighCompleta.tsx           # Componente Figma (~380KB) con Hero, Process, Services, Footer
    svg-*                      # Archivos SVG importados desde Figma
  styles/
    fonts.css                  # Importacion de fuentes
    theme.css                  # Tokens y variables de estilo

supabase/
  functions/
    server/
      index.tsx                # Hono server - endpoint de contacto (/send-email)
      kv_store.tsx             # Utilidad KV store (protegido, no editar)

docs/
  OVERVIEW.md                  # Este archivo
```

## Secciones de la Landing

1. **Hero/Banner** - Titulo principal "DE UNA IDEA A PRODUCTO REAL" con imagen de fondo full-width y caja glass sobre el texto descriptivo.
2. **Proceso** - Seccion que explica el flujo de trabajo.
3. **Servicios** - Cards con BRANDING y AUTOMATIZATION, con decoraciones de lineas diagonales posicionadas en vertices opuestos al contenido. Efectos hover sutiles.
4. **Contacto** - Formulario con campos nombre, email y mensaje. Boton de envio desactivado (gris) hasta que los 3 campos tengan contenido, luego se activa en verde (#63cc63).
5. **Footer** - Informacion de cierre.

## Navbar

- Posicion `fixed top-0` con z-index alto para mantenerla siempre visible.
- Anclas a secciones (#proceso, #servicios, contacto).
- Logo redirige al inicio de la pagina.
- Fondo oscuro detras del logo extendido hasta el borde izquierdo con div absoluto `left: -100vw`.

## Formulario de Contacto

- **Validacion:** Los 3 campos (nombre, email, mensaje) son obligatorios (minimo 1 caracter).
- **Boton enviar:** Comienza gris/desactivado, se activa en verde (#63cc63) con hover cuando todos los campos estan completos.
- **Sin barra de scroll** en el formulario.
- **Flujo de envio:**
  1. Frontend envia POST al endpoint del servidor.
  2. Servidor usa Resend API para enviar email a `martin.juhal91@gmail.com`.
  3. Se guarda copia del mensaje en la tabla KV de Supabase.
  4. Toast de confirmacion en el frontend.

## Backend (Supabase Edge Functions)

- Servidor Hono corriendo en Deno.
- Endpoint de contacto con CORS abiertos.
- Remitente de prueba: `onboarding@resend.dev`.
- Secret `RESEND_API_KEY` configurado en Supabase.

## Notas Tecnicas

- El warning de Babel sobre "deoptimised styling" en `HighCompleta.tsx` es informativo por el tamano del archivo y no afecta el funcionamiento.
- Las imagenes de fondo usan `object-cover` / `object-center` para ser full-width.
- Las decoraciones diagonales en cards de servicios usan posicionamiento absoluto fuera del div con padding, dentro del div con `overflow-clip relative rounded-[inherit]`.

## Para Produccion

- Verificar dominio propio en Resend y actualizar el campo `from` del email.
- Considerar optimizar/dividir `HighCompleta.tsx` si el tamano del bundle es una preocupacion.
