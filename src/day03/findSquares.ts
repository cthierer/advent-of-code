const findSymbol = function* (grid: string[][], symbol: string): Generator<[number, number]> {
	for (let row = 0; row < grid.length; row += 1) {
		const values = grid[row] ?? []
		for (let col = 0; col < values.length; col += 1) {
			const value = values[col]
			if (value === symbol) {
				yield [row, col]
			}
		}
	}
}

const determineMaxLength = (grid: string[][], [row, col]: [number, number]) => {
	if (row > col) {
		return Math.max(grid.length - row, 0)
	}

	const values = grid[row] ?? []
	return Math.max(values.length - col, 0)
}

interface Square {
	coordinates: [number, number]
	length: number
}

const findSquares = function* (grid: string[][], symbol: string): Generator<Square> {
	for (const coordinates of findSymbol(grid, symbol)) {
		const maxLength = determineMaxLength(grid, coordinates)
		const [row, col] = coordinates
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
