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

export default findSymbol
