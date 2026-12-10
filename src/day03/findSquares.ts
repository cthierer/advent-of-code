import { type Square } from './Square.ts'

const determineMaxLength = (grid: string[][], [row, col]: [number, number]) => {
	if (row > col) {
		return Math.max(grid.length - row, 0)
	}

	const values = grid[row] ?? []
	return Math.max(values.length - col, 0)
}

const findSquares = function* (
	grid: string[][],
	allCoordinates: Iterable<[number, number]>,
): Generator<Square> {
	for (const coordinates of allCoordinates) {
		const maxLength = determineMaxLength(grid, coordinates)
		const [row, col] = coordinates
		const symbol = grid[row]?.[col]

		for (let length = 1; length < maxLength; length += 1) {
			if (
				grid[row + length]?.[col] === symbol &&
				grid[row]?.[col + length] === symbol &&
				grid[row + length]?.[col + length] === symbol
			) {
				yield { coordinates, length }
			}
		}
	}
}

export default findSquares
