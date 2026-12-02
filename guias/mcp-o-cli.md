# ¿MCP o CLI? El cuadro para decidir

Los dos le dan a Claude acceso a una app. Cambia el camino, no el destino.

| | **MCP** | **CLI** |
| --- | --- | --- |
| Qué es | Un «enchufe» que queda conectado: le da a Claude una lista de herramientas de la app | Un programa de terminal: Claude escribe el comando y tú lo apruebas |
| Dónde corre | Un servidor aparte, en tu compu o en la nube, todo el tiempo | En tu compu: corre, responde y se cierra |
| Cuánto contexto gasta | Siempre: sus herramientas viven en el contexto aunque no las uses | Solo cuando lo usa: el comando y su respuesta |
| Dónde funciona | En Code y en Chat (incluido el modo Cowork) | Solo donde hay terminal: Code, la terminal y VS Code |
| Cómo se conecta | Settings → Connectors, o «conecta el MCP de X» | Se instala una vez y se inicia sesión («instala el CLI de X y ayúdame a iniciar sesión») |
| Mejor para | Ver y consultar: leer datos, navegar una página, apps sin CLI | Hacer: publicar, subir, migrar, convertir |

## La regla en tres preguntas

1. **¿Tiene CLI?** → Usa el CLI.
2. **¿No, pero tiene MCP o conector?** (o vas a trabajar desde Chat, donde no hay terminal) → Conecta el MCP, y desconéctalo cuando no lo uses.
3. **¿Tampoco?** → Pídele a Claude que use su API: «conéctate a la API de X con mi clave del `.env`».

¿Tiene los dos? **CLI para hacer, MCP para ver y consultar.**

## Con nombres y apellidos

| App | Conviene | Para qué |
| --- | --- | --- |
| GitHub | CLI (`gh`) | Crear repos, subir cambios, abrir PRs |
| Vercel | CLI (`vercel`) | Publicar tu página en un comando |
| Cloudflare | CLI (`wrangler`) | Publicar sitios y workers |
| ffmpeg | CLI | Cortar y convertir video, sin app |
| Meta Ads | MCP | Campañas y métricas (pide Business Manager) |
| Notion | MCP | Leer y escribir páginas y bases |
| Canva | MCP | Crear y editar diseños |
| GoHighLevel | MCP | Contactos, pipelines y conversaciones |
| Supabase | Los dos | CLI: migraciones y deploy · MCP: consultar tus datos |
| Playwright | Los dos | MCP: Claude navega y ve la página · CLI: corre las pruebas |
| Higgsfield | Los dos | CLI: generar desde Code · MCP: generar desde Chat |
| Stripe | Los dos | CLI: probar webhooks · MCP: consultar pagos |

## Cuida tu contexto

- Corre `/context` de vez en cuando. Si arranca arriba de 30 % sin haber escrito nada, tienes demasiados MCP conectados.
- Desconecta los MCP que no uses en ese proyecto: «desconecta el MCP de X en este proyecto».
- Instala el **Medidor de contexto** de este kit: te avisa en verde, amarillo o rojo.
- Nunca pegues claves en el chat. Van en el `.env` del proyecto o en los secretos del entorno.
