import { canExtend, chainOutcome, isBomb, SIZE } from '../sim/engine'
import { CHAINS } from '../sim/items'
import type { GameState, Tile } from '../sim/types'

export function cellName(tile: Tile | null) {
  if (!tile) return 'Blocked'
  return [CHAINS[tile.kind].names[tile.tier], tile.ice && 'frozen', tile.sticky && 'sticky rice',
    tile.lucky && 'bonus move'].filter(Boolean).join(', ')
}

export function moveCursor(i: number, key: string) {
  const col = i % SIZE
  switch (key) {
    case 'ArrowRight': return col === SIZE - 1 ? i : i + 1
    case 'ArrowLeft': return col === 0 ? i : i - 1
    case 'ArrowDown': return i + SIZE >= SIZE * SIZE ? i : i + SIZE
    case 'ArrowUp': return i < SIZE ? i : i - SIZE
    case 'Home': return i - col
    case 'End': return i - col + SIZE - 1
    default: return null
  }
}

export function selection(state: GameState, path: number[], i: number) {
  const tile = state.cells[i]
  if (!tile || tile.ice) return 'blocked'
  if (isBomb(tile)) return 'bomb'
  if (!path.length) return 'start'
  if (path.at(-1) === i && chainOutcome(state, path)) return 'commit'
  if (path.at(-2) === i || canExtend(state, path, i)) return 'step'
  return 'invalid'
}
