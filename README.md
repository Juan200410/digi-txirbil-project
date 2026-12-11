# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Descripción del proyecto

TXIRBIL Planta 4.0 es la plataforma web corporativa e interna de **TXIRBIL Mecanizados S.L.**, una empresa ficticia dedicada al mecanizado de precisión industrial. La aplicación combina una portada pública con información corporativa y una zona privada protegida por autenticación para gestionar la producción y apoyar la toma de decisiones.

Su objetivo es sustituir progresivamente la gestión en papel y Excel por una herramienta digital para consultar órdenes de fabricación, registrar partes e incidencias, revisar la calidad y utilizar analítica e inteligencia artificial. La plataforma está diseñada para dirección, calidad, operarios y clientes, con una interfaz responsive para ordenador y planta.

**Stack tecnológico:** Next.js con App Router y TypeScript, React, Tailwind CSS y componentes shadcn/ui, Supabase para autenticación y datos, Recharts para gráficos, Vercel AI SDK y Google Gemini para funcionalidades de IA.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura de la aplicación

```mermaid
flowchart LR
    Usuario[Navegador] --> Publico[Zona pública]
    Usuario --> Auth[Autenticación]

    subgraph NextJS[Next.js / Vercel]
        Publico["/ · Portada corporativa"]
        Legal["/legal/aviso-legal · /legal/privacidad · /legal/cookies"]
        Auth["/auth/login · /auth/sign-up · /auth/forgot-password"]
        Privado["/protected · Órdenes · Planta · Calidad · Asistente"]
    end

    Auth --> SupabaseAuth[Supabase Auth]
    Privado --> Proxy[Protección de rutas]
    Proxy --> SupabaseAuth
    Privado --> SupabaseData[(Supabase: datos y RLS)]
    Privado --> Gemini[Google Gemini mediante Vercel AI SDK]

    Publico --> Legal
```

### Esquema de rutas

- **Zona pública**
  - `/`: portada corporativa con identidad, sectores, capacidades y parque de máquinas.
  - `/legal/aviso-legal`, `/legal/privacidad`, `/legal/cookies`: información legal.
- **Autenticación**
  - `/auth/login`: inicio de sesión.
  - `/auth/sign-up`: creación de cuenta.
  - `/auth/sign-up-success`: confirmación posterior al registro.
  - `/auth/forgot-password`: solicitud de recuperación.
  - `/auth/update-password`: establecimiento de la nueva contraseña.
  - `/auth/error`: error de autenticación.
- **Zona privada**
  - `/protected`: panel de control.
  - `/protected/ordenes`: órdenes de fabricación.
  - `/protected/planta`: partes e incidencias.
  - `/protected/calidad`: calidad e inspecciones.
  - `/protected/asistente`: asistente de inteligencia artificial.

Las claves privadas se almacenan en variables de entorno del servidor. Supabase gestiona la sesión y el acceso a datos mediante las políticas RLS.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
