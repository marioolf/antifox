<div align="center">

# 🦊 AntiFox

**Plataforma de pruebas de penetración autónomas con IA**

Desde el reconocimiento hasta la entrega del informe, completado de forma autónoma por múltiples agentes · Totalmente visualizable · Intervenible · Entregable

Español | [English](README.en.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [中文](README.zh.md)

[![License](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/AntiFox-AI/antifox?color=success)](https://github.com/AntiFox-AI/antifox/releases/latest)
[![Docker](https://img.shields.io/badge/GHCR-ghcr.io%2Fantifox--ai%2Fantifox-2496ED?logo=docker&logoColor=white)](https://github.com/AntiFox-AI/antifox/pkgs/container/antifox)
[![Go](https://img.shields.io/badge/Go-1.24+-00ADD8?logo=go&logoColor=white)](go.mod)

<img src="screenshots/login.png" alt="AntiFox" width="860" />

</div>

---

## Introducción

AntiFox es una plataforma de pruebas de penetración autónomas con IA: dado un objetivo autorizado, un conjunto de agentes (planificador / workers / agente principal) completa de forma autónoma, en torno a una **arquitectura de doble grafo** (grafo global de activos + grafo de exploración por tarea), el ciclo reconocimiento → descubrimiento de superficie de ataque → verificación de explotación → registro de hallazgos → **entrega del informe**, todo ello totalmente visualizable, intervenible y entregable.

A diferencia de la mayoría de herramientas de automatización de pentesting que "son buenas descubriendo pero se quedan ahí", AntiFox pone el foco en la **entrega**: convertir las vulnerabilidades que encuentra la IA en informes que un ingeniero pueda entender, reproducir, con evidencia, y entregar directamente al cliente.

## ✨ Novedades de v2.0: entrega basada en evidencia

v2.0 se centra en una sola cosa: **convertir "lo encontrado" en "lo entregable"**. El agente fija el proceso de reproducción y la evidencia en el mismo momento en que explota la vulnerabilidad, en lugar de reconstruirlo después, de modo que el trabajo del ingeniero pasa de "armar el informe desde cero" a "verificar y confirmar".

<div align="center">
<img src="screenshots/demo.gif" alt="Demo de AntiFox" width="880" />
</div>

**① El proceso de reproducción se guarda en el momento.** Mientras el agente ejecuta la explotación, registra de forma estructurada en la base de datos cada solicitud, respuesta, resultado esperado y conclusión de verificación, en lugar de reconstruirlo después — eliminando de raíz los pasos de reproducción "incompletos o inventados".

**② La página de hallazgos presenta la cadena de explotación paso a paso.** Una vulnerabilidad ya no es "un comando más una conclusión", sino la cadena completa desde el punto de entrada y los prerrequisitos hasta la explotación paso a paso, cada paso con una explicación en lenguaje natural junto a una solicitud real — el ingeniero entiende el origen y la ruta de explotación en cuanto lo abre.

<div align="center">
<img src="screenshots/finding-steps.png" alt="Cadena de explotación paso a paso" width="860" />
</div>

**③ Cada paso se vincula automáticamente a un paquete de tráfico real.** Todas las solicitudes emitidas durante el trabajo del agente se graban íntegramente vía MITM; al registrar la vulnerabilidad, el sistema vincula con precisión cada paso a su paquete de datos real correspondiente, por ventana temporal y orden de pasos. Con un clic se puede ver la solicitud y respuesta originales, con resaltado de sintaxis, búsqueda en el cuerpo y conteo de coincidencias — sin tener que volver a la herramienta de proxy a reconstruir y reprobar.

<div align="center">
<img src="screenshots/traffic-packet.png" alt="Cada paso vinculado a tráfico real" width="860" />
</div>

**④ La evidencia es el propio paquete.** Para vulnerabilidades como la fuga de información sensible, el paquete de tráfico en sí mismo ya es la evidencia, sin necesidad de recomponerla después a partir de capturas de pantalla.

<div align="center">
<img src="screenshots/env-leak.png" alt="El paquete de tráfico como evidencia" width="860" />
</div>

**⑤ Informes en tres idiomas, de calidad profesional.** Narrativa generada por IA + maquetación con python-docx en un `.docx` listo para entregar (portada / índice / numeración de página / tabla de atributos y reproducción estructurada por cada vulnerabilidad), con el informe completo disponible en chino simplificado / tradicional / inglés.

> Los datos de interfaz mostrados arriba son datos de demostración sintéticos de un entorno de pruebas local.

## Inicio rápido

Requiere **PostgreSQL**; la exploración necesita configurar un **LLM** (`ANTHROPIC_API_KEY` u `OPENAI_API_KEY`, también se puede configurar en la página "Configuración de LLM" de la interfaz). Generar informes `.docx` requiere `python3` + `python-docx` (ya incluido en la imagen Docker).

### Opción 1: despliegue con Docker en un paso (recomendado)

```bash
curl -O https://raw.githubusercontent.com/AntiFox-AI/antifox/main/docker-compose.yml
curl -O https://raw.githubusercontent.com/AntiFox-AI/antifox/main/.env.example
cp .env.example .env          # define POSTGRES_PASSWORD
docker compose up -d          # descarga las imágenes + PostgreSQL e inicia todo automáticamente
```

Abre **http://localhost:8787**; en el primer acceso ve a `/setup` para establecer la contraseña de administrador.

### Opción 2: descargar el binario precompilado

Descarga el zip correspondiente a tu plataforma desde [Releases](https://github.com/AntiFox-AI/antifox/releases/latest) (Linux amd64/arm64 · macOS amd64/arm64 · Windows amd64), y tras descomprimir:

```bash
cp config.example.json config.json    # rellena la conexión a la base de datos
./antifox                             # en Windows es antifox.exe
```

Abre **http://localhost:8787**.

### Opción 3: compilar desde el código fuente

Este proyecto tiene el **código fuente completamente abierto** (AGPL-3.0). Requiere Go 1.24+ / Node 20+ / PostgreSQL / Python 3 (para el renderizado de informes):

```bash
cd web && NEXT_EXPORT=1 npx next build && cd ..           # exportación estática del frontend
mkdir -p server/webui/dist && cp -r web/out/. server/webui/dist/   # embebe el frontend (dist es un artefacto de compilación, no está en git; crea el directorio primero)
CGO_ENABLED=0 go build -tags embedui -o antifox ./cmd/antifox
./antifox
```

Los pasos completos (incluyendo el embebido de skills y el hot-reload en desarrollo) están en [CONTRIBUTING.md](CONTRIBUTING.md).

> **Actualización en un clic**: en despliegues bare-metal / desde código fuente, inicia con `./start.sh`, o usa systemd (ver [`deploy/antifox.service`](deploy/antifox.service), configurando `RestartForceExitStatus=75`); así podrás comprobar e instalar nuevas versiones desde la página "Configuración del sistema" (verificación SHA256 / sustitución atómica / rollback automático en caso de fallo, sin afectar a tus datos). En despliegues Docker, usa `docker compose pull`.

## Más capturas de pantalla

| Panel | Tareas |
| :---: | :---: |
| ![Panel](screenshots/dashboard.png) | ![Tareas](screenshots/tasks.png) |

## Origen

AntiFox nace como un **desarrollo derivado a partir de la v0.1.1** del proyecto de código abierto ARTEX (autor [@Autumn-27](https://github.com/Autumn-27)), y desde entonces sigue de cerca la evolución del proyecto original, con intercambio e inspiración mutua. Agradecemos sinceramente aquí el trabajo fundacional del autor original.

Cabe aclarar que el "descubrimiento automático" y la "entrega del informe" son en realidad dos objetivos distintos: ARTEX hace muy bien el descubrimiento, mientras que la entrega depende mucho del proyecto concreto y varía según el cliente. AntiFox, apoyándose en esa excelente base, ha puesto el esfuerzo de ingeniería precisamente en completar ese eslabón de la "entrega".

## Mejoras respecto a ARTEX

Heredando su excelente base (motor de grafo de exploración, grabación de tráfico MITM, intercepción HITL basada en reglas, orquestación multiagente), AntiFox añade principalmente:

| Aspecto | Descripción |
| --- | --- |
| **Entrega basada en evidencia** | El proceso de reproducción se guarda en el momento, la página de hallazgos presenta la cadena de explotación paso a paso, cada paso se vincula automáticamente a un paquete de tráfico real (resaltado de sintaxis / búsqueda en el cuerpo / conteo de coincidencias) |
| **Informes de calidad profesional** | Narrativa generada por IA + maquetación con python-docx en un .docx listo para entregar (portada / índice / numeración de página / tabla de atributos por vulnerabilidad), disponible en chino simplificado / tradicional / inglés |
| Gestión de informes | Configuración a nivel de organización, plantillas con nombre (emisor / logo / personal / CVSS), generación por tarea, selección de subconjunto de hallazgos a incluir |
| Gestión avanzada de hallazgos | Enriquecimiento con IA a datos estructurados (CVSS / impacto / corrección / reproducción estructurada), cuatro niveles de severidad, enriquecimiento masivo, extracción retroactiva de hallazgos desde la conversación |
| Internacionalización en tres idiomas | Todo el sitio en chino simplificado / tradicional / inglés |
| Gestión de usuarios multiusuario (RBAC) | Matriz de permisos visual, roles personalizados, roles del sistema, alcance a nivel de recurso, auditoría de accesos |
| Base de conocimiento con búsqueda mejorada | RAG de doble capa (global + por tarea) con pgvector, aporta conocimiento de dominio a los agentes |
| Actualización en un clic | Comprueba e instala nuevas versiones desde GitHub Releases en la página de configuración del sistema (verificación SHA256 / sustitución atómica / rollback automático en caso de fallo), la actualización no afecta a los datos |

## Arquitectura técnica

Backend monolítico en Go (con el frontend Next.js embebido vía `go:embed`) + PostgreSQL. El núcleo es la **arquitectura de doble grafo**: un grafo de activos compartido globalmente (la fuente de verdad de activos entre tareas) y un grafo de exploración independiente por tarea (la cadena de linaje de objetivos / intenciones / hechos / hallazgos), interconectados mediante anclas. El motor es dirigido por eventos — cuando el grafo cambia, se despierta el planificador para generar intenciones, los workers toman esas intenciones y las ejecutan, y al escribir el resultado se dispara la siguiente ronda, hasta que el objetivo queda demostrado.

```mermaid
flowchart TB
  subgraph FE[Frontend Next.js · embebido vía go:embed en un único binario]
    UI[Panel · Tareas · Hallazgos · Activos · Tráfico · Informes · Base de conocimiento]
  end
  subgraph SRV[server · Go net/http]
    API[REST /api · JWT · SSE]
    ENG[engine, orquestación dirigida por eventos]
  end
  subgraph AG[Orquestación multiagente]
    PL[planner, planifica · único generador de intenciones]
    WK[worker, ejecuta ×N]
    MA[mainagent, interfaz humano-máquina]
  end
  subgraph DB[PostgreSQL]
    AGRAPH[Grafo de activos · compartido globalmente]
    EGRAPH[Grafo de exploración · independiente por tarea]
  end
  SUB[Grabación de tráfico MITM · intercepción HITL · enriquecimiento de activos · informes · RAG de base de conocimiento]

  UI --> API --> ENG --> PL & WK
  API --> MA
  PL & WK & MA --> DB
  WK --> SUB
```

## Capacidades principales

- Arquitectura de doble grafo: grafo de activos compartido globalmente + grafo de exploración independiente por tarea, interconectados mediante anclas
- Orquestación multiagente: motor dirigido por eventos, el planner genera intenciones / N workers las ejecutan / el mainagent es la interfaz humano-máquina
- Entrega basada en evidencia: la reproducción se guarda en el momento, la página de hallazgos presenta la cadena de explotación paso a paso, cada paso se vincula a un paquete de tráfico real
- Informes en tres idiomas, de calidad profesional: narrativa generada por IA + .docx listo para entregar con python-docx
- Grabación de tráfico MITM, intercepción HITL basada en reglas, sistema de extensión MCP / Skill, base de conocimiento con pgvector

## Síguenos

Para más análisis de casos reales, explicaciones de funciones y novedades de versión de AntiFox, sigue nuestra cuenta oficial de WeChat:

<div align="center">
<img src="screenshots/wechat-qr.jpg" alt="Cuenta oficial de AntiFox" width="200" />
<br/>
<sub>Escanea con WeChat para seguirnos · <b>AntiFox</b></sub>
</div>

## Agradecimientos

- ARTEX (autor [@Autumn-27](https://github.com/Autumn-27)) — la base técnica de este proyecto.

## Licencia y exención de responsabilidad

Este proyecto es de código abierto bajo la licencia **AGPL-3.0**; consulta [LICENSE](LICENSE) para más detalles. El uso, la modificación y la redistribución (incluida su provisión como servicio en red) deben cumplir los términos de dicha licencia.

**AntiFox es una herramienta de pruebas de penetración, solo debe usarse contra objetivos que te pertenezcan, que controles, o para los que hayas obtenido una autorización explícita por escrito.** Las siguientes pautas de uso son un recordatorio de cumplimiento legal y una guía de uso seguro, y **no constituyen una restricción de licencia adicional más allá de la AGPL-3.0** — la AGPL te concede la libertad de ejecutar este software para cualquier fin, mientras que realizar pruebas contra objetivos no autorizados es, en la inmensa mayoría de las jurisdicciones, ilegal por sí mismo, independientemente de los términos de este proyecto.

### Usos permitidos
- Evaluaciones de seguridad y pruebas de penetración sobre sistemas **de tu propiedad o bajo tu control**, así como sobre objetivos para los que hayas obtenido **autorización explícita**;
- Revisiones de seguridad internas de una organización, pruebas autorizadas en entornos de desarrollo / pruebas / preproducción;
- Leer, estudiar e investigar este proyecto, así como verificar principios técnicos en un entorno local aislado;
- Investigación de seguridad, docencia y uso académico.

### Usos prohibidos
- **Queda terminantemente prohibido escanear, sondear, explotar o atacar cualquier sistema, sitio web o servicio conectado a internet sin autorización**;
- Queda prohibido su uso para intrusión ilegal, robo de datos, extorsión, denegación de servicio o cualquier actividad destructiva o delictiva;
- Queda prohibido usar esta herramienta para actividades que infrinjan las leyes y normativas del país o región donde te encuentres.

### Responsabilidad de cumplimiento
Antes de realizar cualquier prueba de seguridad, el usuario debe obtener por su cuenta la autorización legal del objetivo y cumplir con todas las leyes y normativas de su país o región en materia de ciberseguridad, protección de datos y delitos informáticos. Toda responsabilidad legal y consecuencia derivada del uso de este proyecto recae exclusivamente en el usuario.

### Exención de responsabilidad
Este proyecto se ofrece "tal cual" (AS IS), sin garantía expresa ni implícita de ningún tipo. Los autores y colaboradores no se hacen responsables de ninguna pérdida directa o indirecta, pérdida de datos, daño a sistemas o disputa legal derivada del uso de esta herramienta. Al descargar, instalar o usar este proyecto, declaras haber leído, comprendido y aceptado todos los términos anteriores.
