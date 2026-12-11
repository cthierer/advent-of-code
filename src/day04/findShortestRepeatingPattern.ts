const SYMBOL_MISSING_INSTRUCTION = '?'

const COLOR_RED = 'r'

const computeVariations = function* (barcode: string): Generator<string, void> {
	const missingInstructionIdx = barcode.indexOf(SYMBOL_MISSING_INSTRUCTION)
	if (missingInstructionIdx < 0) {
		yield barcode
		return
	}

	const possibleReplacements = new Set(barcode.replaceAll(SYMBOL_MISSING_INSTRUCTION, ''))
	const colors = possibleReplacements.size > 0 ? possibleReplacements : [COLOR_RED]

	for (const color of colors) {
		const nextBarcode =
			barcode.slice(0, missingInstructionIdx) + color + barcode.slice(missingInstructionIdx + 1)
		yield* computeVariations(nextBarcode)
	}
}

const findRepeatingPatterns = function* (
	barcode: string,
	length = barcode.length,
): Generator<string, void> {
	if (length <= 1) {
		return
	}

	const candidate = barcode.slice(0, length - 1)
	const delta = barcode.length - candidate.length
	const search = candidate + barcode.substring(0, delta)

	if (search === barcode) {
		yield candidate
	}

	yield* findRepeatingPatterns(barcode, length - 1)
}

const findShortestRepeatingPattern = (barcode: string) => {
	let shortest
	for (const variation of computeVariations(barcode)) {
		const [shortestPattern] = Array.from(findRepeatingPatterns(variation)).reverse()
		if (shortestPattern && (!shortest || shortestPattern.length < shortest.length)) {
			shortest = shortestPattern
		}
	}
	return shortest ?? barcode
}

export default findShortestRepeatingPattern
