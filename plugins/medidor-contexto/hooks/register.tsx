import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionContextUsage } from 'claude-code'

import type { Lectura } from '../types'

// Context meter: a band above the prompt, green up to 50 %, yellow up to 75 %, red after.
const lectura = atom({ plugin: 'medidor-contexto', key: 'lectura' } as const, null)
const oculto = atom({ plugin: 'medidor-contexto', key: 'oculto' } as const, false)

const VERDE = '#00bb7f'
const AMARILLO = '#fcbb00'
const ROJO = '#f14d4c'
const ANCHO = 20

function colorDe(p: number): string {
  if (p <= 50) return VERDE
  if (p <= 75) return AMARILLO
  return ROJO
}

function consejo(p: number): string {
  if (p <= 50) return 'vas bien'
  if (p <= 75) return 'piensa en compactar pronto'
  return 'compacta ya o abre una sesión nueva'
}

function miles(n: number): string {
  return n >= 1000 ? `${Math.round(n / 1000)}k` : String(n)
}

async function guarda($: EngineInterface, ctx: SessionContextUsage): Promise<void> {
  if (ctx.percent === undefined) {
    await update($, lectura, () => null)
    return
  }
  const nueva: Lectura = { percent: ctx.percent, tokens: ctx.tokens ?? 0, window: ctx.window }
  await update($, lectura, () => nueva)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'medidor', description: 'Muestra u oculta la franja del Medidor de contexto.' })
    const { context } = await $.session.usage()
    await guarda($, context)
    return next(e)
  })

  // pushed after every main-thread turn: no polling
  on('session.measure', async ($, e, next) => {
    await guarda($, e.context)
    return next(e)
  })

  on('command.run', { command: 'medidor' }, async ($, e, next) => {
    const ahora = await read($, oculto)
    await update($, oculto, () => !ahora)
    return { text: ahora ? 'Medidor de contexto visible.' : 'Medidor de contexto oculto. Escribe /medidor para volver a verlo.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const l = await read($, lectura)
    if (e.props.hasSurvey || (await read($, oculto))) return next(e)

    const { Box, Button, Text } = $.ui.resolve(e)

    if (l === null) {
      return (
        <Box>
          <Text dimColor>Contexto: se mide después de la primera respuesta</Text>
        </Box>
      )
    }

    const lleno = Math.min(ANCHO, Math.round((l.percent / 100) * ANCHO))
    const color = colorDe(l.percent)

    return (
      <Box>
        <Text>Contexto </Text>
        <Text color={color}>{'█'.repeat(lleno)}</Text>
        <Text dimColor>{'░'.repeat(ANCHO - lleno)}</Text>
        <Text color={color} bold> {l.percent} % </Text>
        <Text dimColor>({miles(l.tokens)} de {miles(l.window)}) · {consejo(l.percent)} </Text>
        {l.percent > 50 ? (
          <Button
            key="compactar"
            label="Compactar"
            onPress={async () => {
              $.ui.toast('Compactando la conversación…')
              await $.session.compact()
            }}
          />
        ) : null}
        <Button key="ocultar" label="Ocultar" onPress={() => update($, oculto, () => true)} />
      </Box>
    )
  })
}
