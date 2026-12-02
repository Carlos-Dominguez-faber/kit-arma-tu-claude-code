# Guía para usar Projects en Claude

Basada en la guía de Daniel Ávila, el autor de aitmpl.com: [Claude Projects: How to set up a Project before you start working](https://x.com/dani_avila7/status/2104356640749187329) (en inglés). Aquí va la versión corta, en español y para emprendedores.

## Qué es

Un Project es **una conversación con un coordinador**. Le mandas trabajo, él lo reparte en **hilos** y cada hilo corre como su propia sesión, en paralelo. El coordinador escribe el encargo de cada hilo y lleva la cuenta de lo que regresa.

**Cuándo usarlo:** cuando ya tienes tu entorno armado y tu trabajo tiene varias partes que pueden avanzar al mismo tiempo (la landing, los correos y los anuncios de un lanzamiento, por ejemplo). Para una tarea sola, sigue en Code.

## 1. Créalo (5 min)

1. En la barra lateral, **Projects → New project**.
2. Ponle nombre y contesta **What do you want to work on?** en dos o tres líneas.
3. Deja encendido **Project coordinator**: es lo que reparte el trabajo en hilos.
4. En **Context** agrega solo lo que casi todas las tareas van a usar: uno o dos repos, la carpeta del proyecto, una carpeta de Drive.

> **Menos es más.** No subas carpetas con cientos de PDFs u hojas de cálculo. Un contexto limpio hace que Claude confíe en que todo lo que ve es relevante. Lo demás lo nombras en las instrucciones y un hilo lo abre cuando lo necesita.

Si GitHub da error al agregar repos, reconéctalo en Settings → Connectors → GitHub: los hilos piden permisos nuevos.

La primera vez, Claude corre una **configuración inicial**: explora sin cambiar nada y te propone repos, tareas programadas e hilos. Tarda unos minutos.

## 2. Ajustes (el engrane junto al nombre)

### General
- **Nombre e ícono:** con color, para reconocerlo en la barra lateral.
- **What do you want to work on?:** admite hasta 8,000 caracteres. Úsalo completo con esta plantilla:

```
## Qué es
[Tu negocio o proyecto en 3 líneas, con tus números: clientes, ventas, seguidores.]

## El problema
[Qué duele hoy y a quién.]

## Qué estamos construyendo
[El resultado que quieres, cómo sabrás que funcionó y para cuándo.]
```

### Modelos
- **Coordinador:** el que planea y reparte. Vale la pena el modelo más capaz.
- **Hilos:** los que hacen el trabajo. Tienen su propio nivel de esfuerzo.
- **Esfuerzo alto en todos los hilos es lo que más rápido se acaba tu plan.** Empieza con esfuerzo medio en los hilos y súbelo solo en tareas difíciles. Puedes pedir otro modelo para una sola tarea en la conversación.
- Enciende **Continue threads automatically when usage limits reset**.

### Memoria
- **Project instructions** (hasta 16,000 caracteres): es el CLAUDE.md del proyecto. El coordinador y cada hilo nuevo lo reciben al arrancar. Si tus repos ya traen su CLAUDE.md, no lo repitas aquí. Plantilla:

```
## Contexto
[Qué es el proyecto y qué tipo de fuentes tiene.]

## Fuentes
- [repo o carpeta]: [qué es, en una línea]
- [Drive]: [qué hay ahí]

## Fuente de verdad
[Dónde vive la guía de cada fuente y cuál gana si se contradicen.]

## Reglas que nunca se rompen
- [Ej.: nunca publiques sin mi aprobación.]
- [Ej.: los precios solo salen de precios.md.]

## Antes de empezar una tarea
[Cómo saber a qué fuente pertenece y qué leer primero.]
```

- **Auto memory:** son las notas que Claude escribe solo mientras trabaja. Revísalas de vez en cuando y borra lo que ya no es cierto: la memoria vieja mete ruido. Puedes dictarle notas en la caja de abajo («los lanzamientos salen los martes»).

### Entorno
- Cada hilo corre en un **entorno en la nube** y clona tus repos frescos, en una rama nueva.
- **Your computer** permite que los hilos trabajen en tu compu a través de la app de escritorio.
- **Red:** deja **Trusted**. Si un hilo necesita otro dominio, agrégalo con Custom en lugar de abrir todo.
- **Variables de entorno vs. secretos de red:**
  - Variables: valores de configuración (región, ID del proyecto, URLs). Claude las puede leer.
  - **Secretos de red:** para las claves. Se guardan en el entorno con los dominios donde aplican y Claude **nunca las ve**. Así no pegas una llave en el chat jamás.
- **Setup script:** un script que instala lo necesario al arrancar cada sesión, para que Claude no gaste tokens haciéndolo.

### Conectores y plugins
Ya no están en los ajustes del proyecto: viven en tu cuenta y los usan todos los hilos. Conecta solo los que el proyecto necesita (ve el cuadro de MCP o CLI de este kit).

## 3. Mándale trabajo

Pídelo como a un jefe de proyecto, con el resultado y no con los pasos:

```
Prepara el lanzamiento del taller del 15 de enero: landing en Vercel,
3 correos de la secuencia y 5 anuncios para Meta. Reparte el trabajo en
hilos, enséñame el plan antes de empezar y no publiques nada sin mi visto bueno.
```

Sigue el avance en el **panel de hilos**. Cuando un hilo termina, el coordinador te resume lo que hizo.

## Checklist antes de mandar trabajo real

- [ ] Contexto: uno o dos repos y carpetas limpias, nada de basura
- [ ] «What do you want to work on?» con la plantilla completa
- [ ] Modelos: coordinador capaz, hilos en esfuerzo medio
- [ ] Project instructions con fuentes, reglas y fuente de verdad
- [ ] Claves en secretos de red, no en el chat
- [ ] Solo los conectores que el proyecto usa
- [ ] Primera tarea chica para probar antes de la grande
