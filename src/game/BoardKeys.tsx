import { useRef, useState } from 'react'
import type { GameState } from '../sim/types'
import { SIZE } from '../sim/engine'
import { boardGeometry } from './render'
import { cellName, moveCursor } from './boardAccess'

export type BoardAction = number | 'undo' | 'clear'

export default function BoardKeys({ state, path, act, message }: {
  state: GameState
  path: number[]
  act: (action: BoardAction) => void
  message: string
}) {
  const [cursor, setCursor] = useState(() => Math.max(0, state.cells.findIndex(t => t && !t.ice)))
  const cells = useRef<(HTMLButtonElement | null)[]>([])
  const help = 'Arrows move. Space or Enter selects. Select the last tile again to merge. Backspace undoes, Escape clears.'
  return <>
    <div role="grid" className="dish-grid" aria-label="Dish board" aria-describedby="board-help"
      style={{ inset: boardGeometry(100).pad + '%' }}
      onKeyDown={e => {
        if (e.altKey || e.metaKey || e.ctrlKey) return
        const target = moveCursor(cursor, e.key)
        if (target !== null) {
          e.preventDefault()
          cells.current[target]?.focus()
        } else if (['Escape', 'Backspace'].includes(e.key)) {
          e.preventDefault()
          if (!e.repeat) act(e.key === 'Escape' ? 'clear' : 'undo')
        } else if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault()
      }}>
      {Array.from({ length: SIZE }, (_, r) =>
        <div role="row" key={r}>
          {state.cells.slice(r * SIZE, (r + 1) * SIZE).map((tile, c) => {
            const i = r * SIZE + c
            return <button key={i} ref={node => { cells.current[i] = node }} type="button"
              role="gridcell" tabIndex={i === cursor ? 0 : -1}
              aria-label={`Row ${r + 1}, column ${c + 1}, ${cellName(tile)}`}
              aria-selected={path.includes(i)} aria-disabled={!tile || !!tile.ice}
              onFocus={() => setCursor(i)} onClick={() => act(i)} />
          })}
        </div>
      )}
    </div>
    <span className="board-help" id="board-help">{help}</span>
    <span className="board-status" role="status" aria-atomic="true">{message}</span>
  </>
}
