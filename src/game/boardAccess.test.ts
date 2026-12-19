import { expect, it } from 'vitest'
import { commitChain, newGame, suggestChain } from '../sim/engine'
import { LEVELS } from '../sim/levels'
import { cellName, moveCursor, selection } from './boardAccess'
import { clearSave } from './clearSave'

it('moves within the board without wrapping or stealing Tab', () => {
  expect(moveCursor(7, 'ArrowRight')).toBe(7)
  expect(moveCursor(8, 'ArrowLeft')).toBe(8)
  expect(moveCursor(16, 'ArrowUp')).toBe(8)
  expect(moveCursor(55, 'ArrowDown')).toBe(63)
  expect(moveCursor(55, 'Home')).toBe(48)
  expect(moveCursor(0, 'Tab')).toBeNull()
})

it('allows a chain to be built, backtracked and explicitly committed', () => {
  const game = newGame(LEVELS[0], 12)
  const chain = suggestChain(game)!
  expect(selection(game, [], chain[0])).toBe('start')
  for (let i = 1; i < chain.length; i++) {
    expect(selection(game, chain.slice(0, i), chain[i])).toBe('step')
  }
  expect(selection(game, chain, chain.at(-2)!)).toBe('step')
  expect(selection(game, chain, chain.at(-1)!)).toBe('commit')
  expect(commitChain(game, chain)).not.toBe(game)
  expect(cellName(null)).toBe('Blocked')
  const rice = { kind: 0, id: 10, tier: 0, ice: 1, lucky: true }
  expect(cellName(rice)).toMatch(/Rice, frozen, bonus move/)
  game.cells[0] = rice
  expect(selection(game, [], 0)).toBe('blocked')
  game.cells[0] = { kind: 10, tier: 0, id: 11 }
  expect(selection(game, [], 0)).toBe('bomb')
})

it('removes only owned save keys', () => {
  const data = new Set(['bentopia.avatar', 'bentopia.wallet', 'bentopia.music', 'bentopia.stars', 'other'])
  clearSave({ removeItem: key => data.delete(key) })
  expect([...data]).toEqual(['other'])
})
