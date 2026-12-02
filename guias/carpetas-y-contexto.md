# Cómo organizar tus carpetas (y darle a cada proyecto el contexto del cliente)

Claude lee el CLAUDE.md de la carpeta donde lo abres **y el de cada carpeta de arriba**. Nunca el de las carpetas hermanas. Úsalo a tu favor:

```
Developer/
  software/        tus productos
  tools/           herramientas y clases
  playground/      pruebas que se pueden tirar
  clientes/
    patito/
      CLAUDE.md    quién es Patito: negocio, marca, reglas
      app-inventario/
        CLAUDE.md  solo lo de este proyecto
      landing/
        CLAUDE.md
      bot-whatsapp/
        CLAUDE.md
    otro-cliente/
      CLAUDE.md
```

- **Una carpeta por cliente**, con su CLAUDE.md: quién es, qué vende, su marca, su contacto y sus reglas.
- **Una carpeta por proyecto, dentro del cliente**, con un CLAUDE.md corto: el stack, las pantallas, los pendientes. No repitas lo del cliente: si cambia la marca, la cambias en un solo lugar.
- **Abre siempre la carpeta del proyecto.** Claude suma tres capas: tu `~/.claude/CLAUDE.md` (tú) + el del cliente + el del proyecto.
- Los proyectos hermanos no se ven entre sí, y un cliente nunca ve a otro.
- Si Desktop pregunta si confías en la carpeta, di que sí: en una carpeta sin confianza Claude no lee ningún CLAUDE.md.

El CLAUDE.md del cliente:

```
# Cliente: Patito
- Vende patos de hule al mayoreo desde Mérida.
- Contacto: Laura, la dueña. Tono cercano, con tuteo.
- Marca: amarillo #FFD23F y azul #1B4965.
- Reglas: nunca publiques sin su aprobación.
```

El CLAUDE.md de un proyecto:

```
# Proyecto: app de inventario de Patito
- Next.js + Supabase. El cliente está en ../CLAUDE.md
```

**Compruébalo tú (la prueba del pato 🦆):** pon en el CLAUDE.md del cliente «termina cada respuesta con 🦆», abre Claude en la carpeta de un proyecto y pregúntale para qué cliente es. Si contesta con 🦆, el contexto está llegando.

O pídeselo a Claude, abierto en tu carpeta `clientes/`:

```
Crea la carpeta de mi cliente [nombre] con su CLAUDE.md. Entrevístame primero, una pregunta a la vez: qué hace, qué vende, su marca, su contacto y sus reglas. Después crea dentro una carpeta por cada proyecto que te diga, cada una con un CLAUDE.md corto que diga solo de qué trata ese proyecto.
```

