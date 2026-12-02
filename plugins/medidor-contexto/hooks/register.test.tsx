import { expect, test } from 'claude-code/testing'

const BAND = { plugin: 'medidor-contexto', surface: 'desktop', component: 'AbovePrompt', props: {} } as const

function seed(on: any, percent: number) {
  on('state.get', (_: unknown, e: any) =>
    e.key === 'lectura'
      ? { value: { value: { percent, tokens: percent * 2000, window: 200000 }, version: 1 } }
      : { value: { value: false, version: 1 } },
  )
}

test('at 80 % the band is red and offers Compactar', async ($, on) => {
  seed(on, 80)
  const ui = await $.ui.mount(BAND)
  expect((await ui.find({ type: 'Text', text: /80 %/ }))?.text).toContain('80 %')
  expect(await ui.find({ type: 'Button', key: 'compactar' })).toBeDefined()
  await ui.unmount()
})

test('at 30 % there is no Compactar button', async ($, on) => {
  seed(on, 30)
  const ui = await $.ui.mount(BAND)
  expect(await ui.find({ type: 'Button', key: 'compactar' })).toBeUndefined()
  await ui.unmount()
})
