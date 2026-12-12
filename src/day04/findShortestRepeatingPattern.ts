const SYMBOL_MISSING_INSTRUCTION = '?'

const couldMatch = (str1: string, str2: string) =>
	Array.from(str1).every((char1, idx) => {
		if (char1 === SYMBOL_MISSING_INSTRUCTION) {
			return true
		}
		const char2 = str2.at(idx)
		return !char2 || char2 === SYMBOL_MISSING_INSTRUCTION || char2 === char1
	})

const replaceMissingInstructions = (from: string, using: string) =>
	Array.from(from)
		.map((char, idx) => {
			if (char === SYMBOL_MISSING_INSTRUCTION) {
				return using.at(idx) ?? SYMBOL_MISSING_INSTRUCTION
			}
			return char
		})
		.join('')

const findPatternSegment = (barcode: string) => {
	for (let i = 0; i < barcode.length; i += 1) {
		let pattern = barcode.slice(0, i + 1)
		let j = i + 1
		let matches = j < barcode.length
		while (j < barcode.length && matches) {
			const segment = barcode.slice(j, j + pattern.length)
			matches = couldMatch(pattern, segment)
			if (matches) {
				pattern = replaceMissingInstructions(pattern, segment)
			}
			j += pattern.length
		}

		if (matches) {
			return pattern
		}
	}
	return barcode
}

const findShortestRepeatingPattern = (barcode: string) => {
	const shortestSegment = findPatternSegment(barcode)
	return shortestSegment
}

export default findShortestRepeatingPattern
