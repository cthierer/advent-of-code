import * as readline from 'node:readline'
import findShortestRepeatingPattern from './findShortestRepeatingPattern.ts'

const main = async () => {
	const reader = readline.createInterface({ input: process.stdin })

	try {
		const barcodes = await Array.fromAsync(reader)

		let sumInstructions = 0
		for (const barcode of barcodes) {
			const shortestPattern = findShortestRepeatingPattern(barcode)
			sumInstructions += shortestPattern.length
		}
		console.log('\nPART 1\n------\nResult: %d', sumInstructions)

		const giantBarcode = barcodes.join('').trim()
		const shortestPattern = findShortestRepeatingPattern(giantBarcode)
		const numInstructions = shortestPattern.length
		console.log('\nPART 2\n------\nResult: %d', numInstructions)
	} catch (err) {
		console.error('unable to compute barcode instructions: %O', err)
	}
}

main().catch((err: unknown) => {
	console.error('unexpected problem: %O', err)
})
