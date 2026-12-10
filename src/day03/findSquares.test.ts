import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import findSquares from './findSquares.ts'
import findSymbol from './findSymbol.ts'

describe('findSquares', () => {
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
				['.', '#', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.'],
				['.', '#', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
			],
			[
				['.', '.', '.', '.', '.'],
				['.', '.', '.', '.', '.'],
				['.', '#', '#', '.', '.'],
				['.', '#', '#', '.', '.'],
				['.', '.', '.', '.', '.'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				1,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with 2 squares', () => {
		const maps: string[][][] = [
			[
				['#', '.', '.', '#'],
				['.', '#', '#', '.'],
				['.', '#', '#', '.'],
				['#', '.', '.', '#'],
			],
			[
				['#', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.'],
				['.', '.', '#', '.', '#'],
				['.', '.', '.', '.', '.'],
				['#', '.', '#', '.', '#'],
			],
			[
				['#', '.', '.', '.', '#', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '#', '.', '.', '.', '#'],
				['.', '.', '.', '.', '.', '.', '.'],
				['#', '.', '.', '.', '#', '.', '.'],
				['.', '.', '.', '.', '.', '.', '.'],
				['.', '.', '#', '.', '.', '.', '#'],
			],
			[
				['.', '#', '#', '.', '.'],
				['.', '#', '#', '.', '#'],
				['.', '.', '.', '.', '.'],
				['#', '.', '#', '#', '.'],
				['.', '.', '#', '#', '.'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				2,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with 5 squares', () => {
		const maps: string[][][] = [
			[
				['#', '.', '#', '.', '#'],
				['.', '.', '.', '.', '.'],
				['#', '.', '#', '.', '#'],
				['.', '.', '.', '.', '.'],
				['#', '.', '#', '.', '#'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				5,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})

	it('identifies maps with 30 squares', () => {
		const maps: string[][][] = [
			[
				['#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#'],
				['#', '#', '#', '#', '#'],
			],
		]

		for (const map of maps) {
			const squares = Array.from(findSquares(map, findSymbol(map, '#')))
			const numSquares = squares.length
			assert.strictEqual(
				numSquares,
				30,
				`unexpected length ${String(numSquares)} for map: \n${map.map(cols => cols.join('')).join('\n')}\nFound: ${squares.map(({ coordinates: [row, col], length }) => `[${String(row)}, ${String(col)}]: ${String(length)}`).join(', ')}`,
			)
		}
	})
})
