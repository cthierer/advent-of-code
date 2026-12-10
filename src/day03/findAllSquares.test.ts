import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import findAllSquares from './findAllSquares.ts'
import findSymbol from './findSymbol.ts'

describe('findAllSquares', () => {
	it('identifies maps with one square', () => {
		const maps: string[][][] = [
			[
				['#', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.'],
				['#', '.', '.', '.', '#'],
			],
			[
				['.', '#', '.', '.', '.'],
				['.', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
				['#', '.', '.', '.', '.'],
				['.', '.', '.', '#', '.'],
			],
			[
				['.', '.', '#', '.', '.'],
				['.', '.', '.', '.', '.'],
				['#', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
				['.', '.', '#', '.', '.'],
			],
			[
				['.', '.', '.', '.', '#', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['#', '.', '.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '#', '.', '.', '.', '.'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findAllSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				1,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with six squares', () => {
		const maps: string[][][] = [
			[
				['#', '.', '.', '#', '.', '.', '#'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['#', '.', '.', '#', '.', '.', '#'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['#', '.', '.', '#', '.', '.', '#'],
			],
			[
				['.', '.', '#', '.', '.', '.', '.'],
				['.', '.', '.', '.', '#', '.', '.'],
				['.', '#', '.', '.', '.', '.', '#'],
				['.', '.', '.', '#', '.', '.', '.'],
				['#', '.', '.', '.', '.', '#', '.'],
				['.', '.', '#', '.', '.', '.', '.'],
				['.', '.', '.', '.', '#', '.', '.'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findAllSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				6,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with five squares', () => {
		const maps: string[][][] = [
			[
				['#', '.', '#', '#', '#'],
				['.', '#', '#', '.', '#'],
				['#', '#', '.', '#', '#'],
				['.', '#', '.', '#', '.'],
				['.', '#', '#', '.', '#'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findAllSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				5,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with one-hundred and ninety-six squares', () => {
		const maps: string[][][] = [
			[
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#', '#', '#'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findAllSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				196,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})
})
