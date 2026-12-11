import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import findShortestRepeatingPattern from './findShortestRepeatingPattern.ts'

describe('findShortestRepeatingPattern', () => {
	it('handles repeating patterns with no wildcards', () => {
		const barcode = 'rgbrgbrgb'
		const result = findShortestRepeatingPattern(barcode)
		assert.strictEqual(result, 'rgb')
	})

	it('handles one wildcard in the first posisition', () => {
		const barcode = '?rv'
		const result = findShortestRepeatingPattern(barcode)
		assert.strictEqual(result, 'vr')
	})

	it('handles multiple missing instructions', () => {
		const barcodes: [string, number][] = [
			['o??v???y', 5],
			['??bg?v??', 4],
			['??b?????', 1],
			['???', 1],
		]
		for (const [barcode, expected] of barcodes) {
			const pattern = findShortestRepeatingPattern(barcode)
			assert.strictEqual(
				pattern.length,
				expected,
				`invalid pattern "${pattern}" for barcode "${barcode}"`,
			)
		}
	})
})
