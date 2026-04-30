import { spawn } from 'child_process'
import { writeFileSync } from 'fs'
import WebSocket from 'ws'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE   = 'http://localhost:5175/math-game/'
const OUT    = '/Users/itaishopen/code/math-game/screenshots'

async function wait(ms) { return new Promise(r => setTimeout(r, ms)) }

async function withCDP(url, fn, outFile) {
  const port = 9224
  const proc = spawn(CHROME, [
    '--headless=new', `--remote-debugging-port=${port}`,
    '--no-first-run', '--no-default-browser-check',
    '--window-size=480,820', '--hide-scrollbars', url
  ])
  await wait(2500)

  try {
    const list   = await fetch(`http://localhost:${port}/json`).then(r => r.json())
    const wsUrl  = list[0].webSocketDebuggerUrl

    await new Promise((resolve, reject) => {
      const ws = new WebSocket(wsUrl)
      let id = 1
      const pending = {}
      ws.on('message', (raw) => {
        const msg = JSON.parse(raw)
        if (msg.id && pending[msg.id]) pending[msg.id](msg.result)
      })
      const send = (method, params = {}) => new Promise(res => {
        const i = id++
        pending[i] = res
        ws.send(JSON.stringify({ id: i, method, params }))
      })
      ws.on('open', async () => {
        try {
          await fn(send)
          await wait(900)
          const { data } = await send('Page.captureScreenshot', {
            format: 'png', clip: { x:0, y:0, width:480, height:820, scale:1 }
          })
          writeFileSync(outFile, Buffer.from(data, 'base64'))
          console.log('saved', outFile)
        } catch(e) { console.error(e) }
        ws.close()
        resolve()
      })
      ws.on('error', reject)
    })
  } finally {
    proc.kill()
    await wait(400)
  }
}

// Screenshot: Level select
await withCDP(BASE, async (send) => {
  await send('Runtime.evaluate', { expression: `document.querySelector('.btn-primary').click()` })
  await wait(700)
}, `${OUT}/level-select.png`)

// Screenshot: Game board (Play → Easy)
await withCDP(BASE, async (send) => {
  await send('Runtime.evaluate', { expression: `document.querySelector('.btn-primary').click()` })
  await wait(700)
  await send('Runtime.evaluate', { expression: `document.querySelectorAll('button')[2].click()` })
  await wait(800)
}, `${OUT}/game-board.png`)

console.log('Done')
