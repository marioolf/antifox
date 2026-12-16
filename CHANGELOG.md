# Registro de cambios

Resumen de las versiones de este proyecto. El formato sigue [Keep a Changelog](https://keepachangelog.com/), y el versionado sigue [SemVer](https://semver.org/).

## v2.2.0

- **Ampliación del idioma de la interfaz**: se añaden japonés (日本語) y coreano (한국어), llegando a 5 idiomas de interfaz (chino simplificado / chino tradicional / English / 日本語 / 한국어), con carga bajo demanda y cambio instantáneo.
- **README multilingüe**: documentación disponible en chino / inglés / japonés / coreano.
- **Correcciones**: al desplegar un selector dentro de una capa emergente, hacer clic en un espacio en blanco ya no cierra el Dialog/Sheet por error; la imagen Docker de base de datos por defecto incluye ahora la extensión vectorial, por lo que la búsqueda semántica de la base de conocimiento funciona de inmediato.

## v2.1.0

- **Conocimiento del proyecto**: al crear una tarea se pueden subir documentos como carta de autorización / alcance de la prueba / reglas de puntuación / credenciales ya obtenidas, que se incorporan automáticamente al contexto de la prueba y, opcionalmente, a la búsqueda semántica de la base de conocimiento de la tarea (admite md/txt/csv/json/yaml/docx/pdf).
- **Refuerzo de seguridad**: refuerzo de autenticación / limitación de tasa / gestión de credenciales; cambio de contraseña obligatorio en el primer inicio de sesión del admin.
- **Imágenes multiarquitectura**: los artefactos publicados admiten linux/amd64 + arm64.
- Varias mejoras de compatibilidad y estabilidad con gateways de LLM.

## v2.0.3

- **Cabecera de sesión personalizada para LLM**: cada configuración de LLM puede definir una cabecera HTTP cuyo valor es automáticamente el id de la sesión actual —— para adaptarse a gateways como opencode que hacen caché de prompts / enrutamiento fijo por sesión.
- **Proxy de salida global**: el tráfico de todos los Agents hacia el objetivo puede salir a través de un proxy de salida (http/https/socks5), para ocultar la IP de origen / usar un salto intermedio; incluye "probar disponibilidad" (muestra la IP de salida a través del proxy).
- **Selección de salida por tarea**: al crear una tarea se puede elegir si usa el proxy global o la conexión directa.
- **Confirmar enriquece automáticamente**: al confirmar manualmente una vulnerabilidad, se enriquece automáticamente a datos estructurados, lista para entregar.
- **Gestión de informes**: los informes nuevos listan por defecto solo las vulnerabilidades confirmadas (mostrando estado / CVSS); el cuerpo reutiliza los datos ya enriquecidos.
- **Autocompletado de leyendas de evidencia**: las leyendas de las capturas de evidencia se generan automáticamente a partir del texto del paso de reproducción, y son editables.
- **Mejoras en el detalle de hallazgos**: desplegable de estado, títulos de sección, copiar con un clic.
- **Corrección del filtro de tareas en tráfico**: el filtro por tarea ahora superpone también la ventana de actividad de la tarea, evitando que se mezcle el tráfico de varias pruebas sobre el mismo objetivo.
- La página de configuración del sistema pasa a un diseño adaptable de dos columnas.

## v2.0.2

- **Actualización en un clic**: comprueba e instala nuevas versiones de GitHub desde la página de configuración del sistema (verificación SHA256 / sustitución atómica / rollback automático en caso de fallo), sin afectar a los datos.
- Los artefactos publicados incluyen el script de supervisión `start.sh` y una plantilla de systemd.

## v2.0.1

- Los pasos de reproducción se vinculan automáticamente a paquetes de tráfico reales al guardarse.

## v2.0.0

- Entrega basada en evidencia: el proceso de reproducción se guarda en el momento, la página de hallazgos presenta la cadena de explotación paso a paso, cada paso se vincula a un paquete de tráfico real; informes en tres idiomas de calidad profesional.
