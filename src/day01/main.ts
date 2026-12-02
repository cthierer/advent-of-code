import { lstatSync } from 'node:fs'
import * as readline from 'node:readline'

const readIds = async function* (reader: readline.Interface) {
	for await (const line of reader) {
		const idValue = Number.parseInt(line, 10)
		if (Number.isNaN(idValue)) {
			throw new Error(`invalid value "${line}": expected a number`)
		}
		yield idValue
	}
}

const countFrequencies = async function* <T>(generator: AsyncGenerator<T>) {
	const frequencies = new Map<T, number>()
	for await (const value of generator) {
		const frequency = frequencies.get(value) ?? 0
		frequencies.set(value, frequency + 1)
		yield value
	}
	return Array.from(frequencies.entries()).sort(([, frequencyA], [, frequencyB]) => frequencyB - frequencyA)
}

const getFrequencies = async <T>(generator: AsyncGenerator<T>) => {
	const countingFrequencies = countFrequencies(generator)
	let next = await countingFrequencies.next()
	while (!next.done) {
		next = await countingFrequencies.next()
	}
	return next.value
}

const part1 = async () => {
	const reader = readline.createInterface({ input: process.stdin })
	const readingIds = readIds(reader)

	try {
		const frequencies = await getFrequencies(readingIds)
		const topThree = frequencies.slice(0, 3).map(([id]) => id)
		const product = topThree.reduce((last, value) => last * value)

		console.log('Result: %d', product)
	} catch (err) {
		console.error('unable to read ID list: %O', err)
	}
}

part1()
