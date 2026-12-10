import { Decimal } from 'decimal.js'

const calcDistance = ([rowA, colA]: [number, number], [rowB, colB]: [number, number]): Decimal =>
	Decimal.pow(rowB - rowA, 2).add(Decimal.pow(colB - colA, 2))

const calcOppositeVertexDistance = (length: Decimal): Decimal => length.mul(2)

const findNextVertex = function* (
	candidates: [number, number][],
	found: [number, number][] = [],
): Generator<[number, number][]> {
	if (found.length >= 4) {
		yield found
	}

	const [first, second, third] = found

	for (let i = 0; i < candidates.length; i += 1) {
		const coordinates = candidates[i]
		if (!coordinates) {
			continue
		}

		if (!first) {
			yield* findNextVertex(candidates.slice(i + 1), [coordinates])
			continue
		}

		if (!second) {
			yield* findNextVertex(candidates.slice(i + 1), [first, coordinates])
			continue
		}

		const length = calcDistance(first, second)
		const oppositeVertexLength = calcOppositeVertexDistance(length)

		if (!third) {
			const distanceA = calcDistance(first, coordinates)
			const distanceB = calcDistance(second, coordinates)

			if (distanceA.equals(length) && distanceB.equals(oppositeVertexLength)) {
				yield* findNextVertex(candidates.slice(i + 1), [first, second, coordinates])
			}
			continue
		}

		const distanceA = calcDistance(first, coordinates)
		const distanceB = calcDistance(second, coordinates)
		const distanceC = calcDistance(third, coordinates)

		if (
			distanceA.equals(oppositeVertexLength) &&
			distanceB.equals(length) &&
			distanceC.equals(length)
		) {
			yield* findNextVertex(candidates.slice(i + 1), [first, second, third, coordinates])
		}
	}
}

interface Square {
	coordinates: [number, number]
	length: number
}

const findAllSquares = function* (allCoordinates: Iterable<[number, number]>): Generator<Square> {
	const arrCoordinates = Array.from(allCoordinates)
	for (const square of findNextVertex(arrCoordinates)) {
		const [first, second] = square
		if (!first || !second) {
			continue
		}

		const length = calcDistance(first, second).toNumber()
		yield { coordinates: first, length }
	}
}

export default findAllSquares
