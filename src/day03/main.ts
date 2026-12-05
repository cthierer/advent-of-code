import * as readline from 'node:readline'
import findSquares from './findSquares.ts'

const SYMBOL_TREE = '#'

const readMap = async (reader: AsyncIterable<string>): Promise<string[][]> => {
	const grid: string[][] = []

	let row = 0
	for await (const line of reader) {
		const values = []
		for (let col = 0; col < line.length; col += 1) {
			const symbol = line.charAt(col)
			values.push(symbol)
		}

		grid[row] = values
		row += 1
	}

	return grid
}

const main = async () => {
	const reader = readline.createInterface({ input: process.stdin })

	try {
		const map = await readMap(reader)
		const treeSquares = Array.from(findSquares(map, SYMBOL_TREE))
		const numTreeSquares = treeSquares.length
		console.log('\nPART 1\n------\nResult: %d', numTreeSquares)
	} catch (err) {
		console.error('unable to find squares: %O', err)
	}
}

main().catch((err: unknown) => {
	console.error('unexpected problem: %0', err)
})
