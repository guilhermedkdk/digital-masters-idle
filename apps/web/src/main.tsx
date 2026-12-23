import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { httpApi } from './api'
import { PixiBattle } from './battle/PixiBattle'
import { PixiHub } from './hub/PixiHub'
import { paceIdleMotion } from './idle-motion'
import './index.css'
import './layout.css'

// The faces the first screens write in. Fontsource swaps them in late, so without the wait a
// cold load draws its first text in system-ui and then changes it; a slow network gets them late
// rather than the game never.
const FIRST_FACES = [
  '400 16px Saira',
  '600 16px Saira',
  '700 16px "Saira Condensed"',
  '800 16px "Saira Condensed"',
  '700 16px Oxanium',
]
const FONT_WAIT_MS = 1500

const fontsReady = Promise.race([
  Promise.all(FIRST_FACES.map((face) => document.fonts.load(face))),
  new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS)),
]).catch(() => undefined)

paceIdleMotion()

const root = document.getElementById('root')
if (!root) throw new Error('index.html has no #root element')

createRoot(root).render(
  <StrictMode>
    <App api={httpApi} Battle={PixiBattle} Hub={PixiHub} ready={fontsReady} />
  </StrictMode>,
)
