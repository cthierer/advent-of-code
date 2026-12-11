import * as readline from 'node:readline'
import findShortestRepeatingPattern from './findShortestRepeatingPattern.ts'

const readBarcode = async function* (reader: AsyncIterable<string>) {
	for await (const line of reader) {
		yield line
	}
}

const main = async () => {
	const reader = readline.createInterface({ input: process.stdin })

	try {
		let sumInstructions = 0
		for await (const barcode of readBarcode(reader)) {
			const shortestPattern = findShortestRepeatingPattern(barcode)
			sumInstructions += shortestPattern.length
		}

		console.log('\nPART 1\n------\nResult: %d', sumInstructions)
	} catch (err) {
		console.error('unable to compute barcode instructions: %O', err)
	}
}

main().catch((err: unknown) => {
	console.error('unexpected problem: %O', err)
})
