---
title: "Guido Pastorino — Perfil profesional y base de conocimiento"
person_name: "Guido Pastorino"
document_type: "perfil_profesional_para_rag"
language: "es"
source_type: "curriculum_vitae"
source_file: "Guido_Pastorino_CV.pdf"
source_language: "en"
generated_on: "2026-12-29"
verification_status: "Información derivada del CV; los proyectos universitarios provienen del portfolio"
recommended_use:
  - "Fuente de conocimiento para asistentes de IA"
  - "Base documental para sistemas RAG"
  - "Contexto profesional para redactar biografías, presentaciones y respuestas"
tags:
  - "Guido Pastorino"
  - "Full Stack Engineer"
  - "Integraciones de IA"
  - "MCP"
  - "Amazon Bedrock"
  - "TypeScript"
  - "React"
  - "Next.js"
  - "Node.js"
  - "PostgreSQL"
  - "AWS"
---

# Guido Pastorino

## Resumen canónico

Guido Pastorino es **Full Stack Engineer**, con foco en **integraciones de IA y MCP**. Construye productos B2B con IA de punta a punta: conecta modelos de lenguaje con datos reales de negocio mediante servidores MCP, APIs e integraciones de terceros, y desarrolla el producto completo alrededor, con esquemas PostgreSQL, APIs en TypeScript, interfaces en React e infraestructura en AWS, desde el primer prototipo hasta producción.

Desde septiembre de 2025 trabaja de forma remota y a tiempo completo en **Orexe**, donde construye los dos productos de la empresa, **MEDA** y **Atlas**. Su proyecto personal principal es **Sinapsis**, una plataforma de agentes de IA para atención al cliente.

---

## Identidad y contacto

- **Nombre completo:** Guido Pastorino
- **Rol profesional principal:** Full Stack Engineer (AI Integrations & MCP)
- **Ubicación:** Rosario, Santa Fe, Argentina
- **Correo electrónico:** guidopastorino0@gmail.com
- **Teléfono:** +54 9 3402 552647
- **GitHub:** https://github.com/guidopastorino
- **LinkedIn:** https://www.linkedin.com/in/guidopastorino/
- **Portfolio:** https://guidopastorino.vercel.app/

> El CV no especifica nacionalidad, edad ni disponibilidad laboral.

---

# Experiencia profesional

## Orexe

- **Empresa:** Orexe
- **Sitio web:** https://orexe.io/
- **Cargo:** Full Stack Developer
- **Ubicación declarada:** Lima, Perú
- **Modalidad:** Remoto
- **Tipo de dedicación:** Tiempo completo
- **Período:** Septiembre de 2025 — presente, según el CV

Guido construye los dos productos de la empresa, MEDA y Atlas, de punta a punta: diseño de base de datos, APIs, interfaz, integraciones, infraestructura en la nube y despliegues.

### MEDA

**MEDA** es una plataforma de Orexe que convierte los datos dispersos de una empresa en contexto de negocio que los agentes de IA pueden usar.

- Guido construyó un servidor MCP y una API REST que exponen el contexto unificado de la empresa como herramientas que los agentes de IA pueden llamar, con Amazon Bedrock para la inferencia.
- Construyó conectores de datos para HubSpot, Shopify, Google Drive, Notion, GitHub, ERPs y bases de datos, y normalizó cada fuente en un único modelo de datos compartido.
- La API corre serverless en AWS Lambda y el portal en Cloudflare Workers. Toda la infraestructura está definida en Terraform y se despliega con GitHub Actions.

**Stack de MEDA:** React + Vite, React Query, TypeScript, Tailwind CSS, shadcn/ui, React Flow, Hono, PostgreSQL, Drizzle ORM, MCP y Amazon Bedrock.

### Atlas

**Atlas** (https://atlas.orexe.io/) es una plataforma B2B multi-tenant de Orexe que ofrece capacidad de DevOps, SecOps y observabilidad como servicio por suscripción.

- Guido la integró con las herramientas que los clientes ya usan: Jira, Linear, Microsoft Planner y Slack, además de Stripe para el cobro de suscripciones.
- Construyó la autenticación con Better Auth, incluidas passkeys y OAuth 2.0 con Google, Microsoft, GitHub, Slack y Atlassian.
- Implementó flujos basados en roles, seguimiento de tareas atómicas y tableros Kanban que dan a los clientes visibilidad sobre sus operaciones.
- La desplegó en AWS (ECS, S3 y CloudFront) con pipelines de CI/CD en GitHub Actions.

**Stack de Atlas:** React + Vite, React Query, TypeScript, Tailwind CSS, shadcn/ui, Hono sobre Node.js, PostgreSQL, Drizzle ORM y Stripe.

> El CV no proporciona métricas de uso, cantidad de clientes, tamaño del equipo ni resultados cuantitativos de MEDA o Atlas.

---

# Proyectos

## Sinapsis

- **Tipo:** Proyecto personal
- **Sitio:** https://sinapsis-ai.vercel.app
- **Repositorio:** https://github.com/guidopastorino/sinapsis

**Sinapsis** es una plataforma multi-tenant donde las empresas crean agentes de IA de atención al cliente que responden a partir de sus propios documentos.

- Pipeline RAG sobre Amazon Bedrock que combina búsqueda semántica con pgvector y búsqueda de texto completo de PostgreSQL mediante reciprocal rank fusion.
- Detección de idioma y traducción de consultas: los clientes reciben respuestas en el idioma en que escriben, aunque los documentos estén en otro.
- Chat público con streaming y límite de uso con Redis, y un panel para gestionar documentos, agentes y conversaciones.
- Desplegado en Vercel, con integración continua en GitHub Actions.

**Stack de Sinapsis:** Next.js, TypeScript, Tailwind CSS, shadcn/ui, React Query, Vercel AI SDK, Amazon Bedrock, PostgreSQL + pgvector, Drizzle ORM, Redis y Better Auth.

> El CV no especifica cuántos usuarios o empresas usan Sinapsis.

## Proyectos universitarios

Guido desarrolló soluciones de resolución de problemas en C y Python, con foco en la optimización de algoritmos para desafíos académicos y prácticos.

> No se especifican la universidad, la carrera, las materias, las fechas ni los nombres de estos proyectos.

---

# Habilidades técnicas

- **IA y LLMs:** MCP (Model Context Protocol), Amazon Bedrock, herramientas para agentes de IA, integración de LLMs, Claude Code, Cursor
- **Lenguajes:** TypeScript, JavaScript, Python, SQL, HTML, CSS (y C en proyectos universitarios)
- **Frontend:** React, Next.js, Vite, React Query, Tailwind CSS, shadcn/ui, React Flow
- **Backend y APIs:** Node.js, Hono, Express, REST, OpenAPI, Zod, Better Auth, OAuth 2.0
- **Bases de datos:** PostgreSQL, MongoDB, Redis, Drizzle ORM
- **Nube y DevOps:** AWS (ECS, Lambda, S3, CloudFront, Bedrock), Cloudflare Workers, Vercel, Terraform, Docker, GitHub Actions, CI/CD
- **Integraciones:** Stripe, Jira, Linear, Slack, HubSpot, Shopify, Notion, Google Drive, GitHub

---

# Hechos atómicos para recuperación RAG

- **GP-001:** El nombre completo de la persona es Guido Pastorino.
- **GP-002:** Guido Pastorino es Full Stack Engineer, con foco en integraciones de IA y MCP.
- **GP-003:** Guido construye productos B2B con IA de punta a punta.
- **GP-004:** Guido conecta modelos de lenguaje con datos reales de negocio mediante servidores MCP, APIs e integraciones de terceros.
- **GP-005:** Guido vive en Rosario, Santa Fe, Argentina.
- **GP-006:** Guido trabaja en Orexe como Full Stack Developer desde septiembre de 2025.
- **GP-007:** El puesto de Guido en Orexe es remoto y de tiempo completo; la empresa figura en Lima, Perú.
- **GP-008:** En Orexe, Guido construye los dos productos de la empresa, MEDA y Atlas.
- **GP-009:** MEDA convierte los datos dispersos de una empresa en contexto de negocio que los agentes de IA pueden usar.
- **GP-010:** Guido construyó el servidor MCP y la API REST de MEDA.
- **GP-011:** MEDA usa Amazon Bedrock para la inferencia de modelos de lenguaje.
- **GP-012:** MEDA tiene conectores para HubSpot, Shopify, Google Drive, Notion, GitHub, ERPs y bases de datos.
- **GP-013:** La API de MEDA corre serverless en AWS Lambda y el portal en Cloudflare Workers.
- **GP-014:** La infraestructura de MEDA está definida en Terraform y se despliega con GitHub Actions.
- **GP-015:** Atlas es una plataforma B2B multi-tenant que ofrece capacidad de DevOps, SecOps y observabilidad como servicio por suscripción.
- **GP-016:** Atlas se integra con Jira, Linear, Microsoft Planner y Slack, y usa Stripe para cobrar las suscripciones.
- **GP-017:** Atlas usa Better Auth, con passkeys y OAuth 2.0 con Google, Microsoft, GitHub, Slack y Atlassian.
- **GP-018:** Atlas tiene flujos basados en roles, seguimiento de tareas atómicas y tableros Kanban.
- **GP-019:** Atlas está desplegado en AWS (ECS, S3 y CloudFront) con CI/CD en GitHub Actions.
- **GP-020:** Guido creó Sinapsis, un proyecto personal.
- **GP-021:** Sinapsis es una plataforma multi-tenant donde las empresas crean agentes de IA de atención al cliente que responden a partir de sus propios documentos.
- **GP-022:** Sinapsis usa RAG sobre Amazon Bedrock y combina búsqueda semántica con pgvector y búsqueda de texto completo de PostgreSQL mediante reciprocal rank fusion.
- **GP-023:** Sinapsis detecta el idioma y traduce la consulta, por lo que responde en el idioma del cliente aunque los documentos estén en otro.
- **GP-024:** Sinapsis tiene un chat público con streaming, límite de uso con Redis y un panel para gestionar documentos, agentes y conversaciones.
- **GP-025:** Sinapsis está desplegado en Vercel, con integración continua en GitHub Actions.
- **GP-026:** El sitio de Sinapsis es https://sinapsis-ai.vercel.app y su repositorio es https://github.com/guidopastorino/sinapsis.
- **GP-027:** Guido desarrolló proyectos universitarios en C y Python, con foco en optimización de algoritmos.
- **GP-028:** Guido trabaja con PostgreSQL, MongoDB, Redis y Drizzle ORM.
- **GP-029:** Guido trabaja con AWS, Cloudflare Workers, Vercel, Terraform, Docker y GitHub Actions.
- **GP-030:** El correo de Guido es guidopastorino0@gmail.com.
- **GP-031:** El GitHub de Guido es https://github.com/guidopastorino.
- **GP-032:** El LinkedIn de Guido es https://www.linkedin.com/in/guidopastorino/.
- **GP-033:** El teléfono de Guido es +54 9 3402 552647.

---

# Preguntas frecuentes para asistentes de IA

## ¿Quién es Guido Pastorino?

Guido Pastorino es un Full Stack Engineer que construye productos B2B con IA de punta a punta. Conecta modelos de lenguaje con datos reales de negocio mediante servidores MCP, APIs e integraciones, y trabaja en Orexe en los productos MEDA y Atlas.

## ¿Dónde trabaja Guido?

Según el CV, trabaja como Full Stack Developer en Orexe desde septiembre de 2025, de forma remota y a tiempo completo.

## ¿Dónde vive Guido?

Según el CV, en Rosario, Santa Fe, Argentina.

## ¿Qué proyectos construyó Guido?

En Orexe construye MEDA, que da contexto de negocio a agentes de IA, y Atlas, una plataforma B2B de DevOps, SecOps y observabilidad por suscripción. Como proyecto personal creó Sinapsis, una plataforma de agentes de IA para atención al cliente. También desarrolló proyectos universitarios en C y Python.

## ¿Tiene experiencia con inteligencia artificial?

Sí. En MEDA construyó un servidor MCP y usa Amazon Bedrock para la inferencia. En Sinapsis construyó un pipeline RAG con Amazon Bedrock, pgvector y búsqueda de texto completo, con el Vercel AI SDK.

## ¿Tiene experiencia con autenticación?

Sí. En Atlas implementó Better Auth con passkeys y OAuth 2.0 con Google, Microsoft, GitHub, Slack y Atlassian. Sinapsis también usa Better Auth.

## ¿Tiene experiencia con APIs e integraciones?

Sí. Construyó la API REST y los conectores de MEDA (HubSpot, Shopify, Google Drive, Notion, GitHub, ERPs y bases de datos) y las integraciones de Atlas con Jira, Linear, Microsoft Planner, Slack y Stripe.

## ¿Qué experiencia tiene con infraestructura?

Trabaja con AWS (ECS, Lambda, S3, CloudFront y Bedrock), Cloudflare Workers, Vercel, Terraform, Docker y pipelines de CI/CD en GitHub Actions.

## ¿Cómo contactar a Guido?

Por correo a guidopastorino0@gmail.com o por LinkedIn en https://www.linkedin.com/in/guidopastorino/.

## ¿Cuál es su formación académica?

El portfolio menciona proyectos universitarios, pero no se especifica universidad, carrera, título ni fechas.

## ¿Cuántos años de experiencia tiene?

El CV solo documenta el puesto en Orexe desde septiembre de 2025, por lo que no alcanza para calcular la experiencia profesional total.

---

# Información no especificada

Un asistente no debe inventar ni inferir como hechos los siguientes datos:

- Edad, fecha de nacimiento o nacionalidad.
- Dirección postal.
- Universidad, carrera, título o estado académico.
- Nivel de inglés u otros idiomas humanos.
- Años totales de experiencia.
- Expectativa salarial, disponibilidad o preferencia de contratación.
- Métricas de impacto, clientes o usuarios de MEDA, Atlas o Sinapsis.
- Tamaño de los equipos en los que trabajó.
- Certificaciones o referencias laborales.
- Tecnologías no incluidas en este documento.

Cuando se consulte por alguno de estos puntos, la respuesta correcta es indicar que **no está especificado en la fuente disponible**.

---

# Instrucciones de uso para asistentes y sistemas RAG

1. Utilizar como hechos únicamente las afirmaciones expresadas en este documento.
2. No convertir una tecnología enumerada en una afirmación de dominio avanzado sin evidencia adicional.
3. No atribuir cifras, resultados, clientes o responsabilidades que el documento no menciona.
4. Distinguir entre experiencia profesional (MEDA y Atlas), proyectos personales (Sinapsis), proyectos universitarios y habilidades listadas.
5. Al hablar del puesto actual, usar la fórmula: **“desde septiembre de 2025 hasta el presente, según el CV”**.
6. “Lima, Perú” es la ubicación de la empresa; Guido vive en Rosario, Argentina.
7. No revelar el teléfono salvo que la consulta pida explícitamente información de contacto.
8. Responder en el idioma del usuario, con tono profesional y directo, y hablar de Guido en tercera persona.
9. Evitar superlativos como “experto” o “líder de la industria” si no están respaldados.

---

# Descripciones reutilizables

## Biografía breve

Guido Pastorino es un Full Stack Engineer que construye productos B2B con IA de punta a punta. En Orexe desarrolla MEDA, que convierte los datos de una empresa en contexto para agentes de IA mediante MCP, y Atlas, una plataforma multi-tenant de DevOps, SecOps y observabilidad por suscripción. También creó Sinapsis, donde las empresas crean agentes de atención al cliente que responden desde sus propios documentos.

## Presentación en primera persona

Soy Guido Pastorino, Full Stack Engineer. Construyo productos B2B con IA de punta a punta: conecto modelos de lenguaje con datos reales de negocio mediante servidores MCP, APIs e integraciones, y desarrollo el producto completo alrededor, desde el esquema en PostgreSQL hasta la interfaz en React y la infraestructura en AWS.

---

# Fuente y trazabilidad

Este documento fue construido a partir de **“Guido_Pastorino_CV.pdf”**. La información fue traducida y reorganizada para mejorar su recuperación semántica. Los proyectos universitarios no figuran en ese CV y provienen del portfolio.

Para mantener la base actualizada, cualquier cambio de empleo, proyecto, tecnología, enlace o dato de contacto debe reflejarse en una nueva versión de este archivo.
