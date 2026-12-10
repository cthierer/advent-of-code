import type { Square } from './Square.ts'

const findAllSquares = function* (
	grid: string[][],
	allCoordinates: Iterable<[number, number]>,
): Generator<Square> {
	const points = Array.from(allCoordinates)

	for (const [rowA, colA] of points) {
		const symbol = grid[rowA]?.[colA]

		for (const [rowB, colB] of points) {
			const deltaRow = rowB - rowA
			const deltaCol = colB - colA

			if (deltaRow < 0 || deltaCol <= 0) {
				continue
			}

			if (
				grid[rowB]?.[colB] === symbol &&
				grid[rowA + deltaCol]?.[colA - deltaRow] === symbol &&
				grid[rowB + deltaCol]?.[colB - deltaRow] === symbol
			) {
				yield { coordinates: [rowA, colA], length: Math.hypot(deltaRow, deltaCol) }
			}
		}
	}
}

export default findAllSquares
