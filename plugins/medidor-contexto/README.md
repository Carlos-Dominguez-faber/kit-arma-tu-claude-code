# Medidor de contexto

Mod para Claude Code que pone una franja arriba del prompt con cuánto contexto llevas usado en la sesión:

- **Verde** hasta 50 %: vas bien.
- **Amarilla** hasta 75 %: piensa en compactar pronto.
- **Roja** después: compacta ya o abre una sesión nueva.

Arriba de 50 % aparece el botón **Compactar**, que resume la conversación para liberar espacio. El botón **Ocultar** la esconde, y el comando `/medidor` la vuelve a mostrar.

Se actualiza solo después de cada respuesta de Claude, sin consultar nada por su cuenta. No lee tus archivos ni manda datos a ningún lado. Pide Claude Code 2.1.295 o más nuevo.
