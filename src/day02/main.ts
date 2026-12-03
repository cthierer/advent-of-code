import * as readline from 'node:readline'

const COLOR_RED = 'r'
const COLOR_ORANGE = 'o'
const COLOR_YELLOW = 'y'
const COLOR_GREEN = 'g'
const COLOR_BLUE = 'b'
const COLOR_VIOLET = 'v'

const COLORS = [COLOR_RED, COLOR_ORANGE, COLOR_YELLOW, COLOR_GREEN, COLOR_BLUE, COLOR_VIOLET]

const readProgram = async function* (reader: readline.Interface) {
	for await (const line of reader) {
		for (let i = 0; i < line.length; i += 1) {
			yield line.charAt(i)
		}
	}
}

const iterateWaypoints = function* (start: string = COLOR_RED) {
	let idx = COLORS.findIndex(elem => start === elem)
	if (idx < 0) {
		throw new Error(`unrecognized starting color: "${start}"`)
	}
	while (true) {
		if (idx >= COLORS.length) {
			idx = 0
		}
		yield COLORS[idx]
		idx += 1
	}
}

const navigate = function* (start: string = COLOR_RED) {
	const waypoints = iterateWaypoints(start)
	let next = waypoints.next()
	let distance = 0
	while (!next.done) {
		const destination = (yield distance) as unknown
		if (typeof destination !== 'string' || !COLORS.includes(destination)) {
			throw new Error(`invalid destination: "${String(destination)}"`)
		}

		next = waypoints.next()
		distance = 1
		while (!next.done && next.value !== destination) {
			distance += 1
			next = waypoints.next()
		}
	}
}

const walkWaypoints = async (program: AsyncGenerator<string>, startAt: string = COLOR_RED) => {
	const navigator = navigate(startAt)
	const start = navigator.next()
	if (start.done) {
		throw new Error('empty program')
	}

	let path: [string, number][] = [[startAt, start.value]]
	for await (const destination of program) {
		const { value: distance, done } = navigator.next(destination)
		if (typeof distance === 'number') {
			path = [...path, [destination, distance]]
		}
		if (done) {
			break
		}
	}

	return path
}

const main = async () => {
	const reader = readline.createInterface({ input: process.stdin })
	const readingProgram = readProgram(reader)

	try {
		const path = await walkWaypoints(readingProgram)
		const sum = path.reduce((sum, [, distance]) => sum + distance, 0)
		console.log('\nPART 1\n------\nResult: %d', sum)
	} catch (err) {
		console.error('unable to read program: %O', err)
	}
}

main().catch((err: unknown) => {
	console.error('unexpected problem: %O', err)
})
