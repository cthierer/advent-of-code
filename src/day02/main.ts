import * as readline from 'node:readline'

const COLOR_RED = 'r'
const COLOR_ORANGE = 'o'
const COLOR_YELLOW = 'y'
const COLOR_GREEN = 'g'
const COLOR_BLUE = 'b'
const COLOR_VIOLET = 'v'

const COLORS = [COLOR_RED, COLOR_ORANGE, COLOR_YELLOW, COLOR_GREEN, COLOR_BLUE, COLOR_VIOLET]

const readProgram = async function* (reader: AsyncIterable<string>) {
	for await (const line of reader) {
		for (let i = 0; i < line.length; i += 1) {
			yield line.charAt(i)
		}
	}
}

const iterateWaypoints = function* (step: number): Generator<string> {
	const delta = step % COLORS.length
	let idx = 0
	while (true) {
		if (idx >= COLORS.length) {
			idx = delta - 1
		}

		if (idx < 0) {
			idx = COLORS.length - Math.abs(delta)
		}

		const color = COLORS[idx]
		if (!color) {
			throw new Error(`unexpected state, invalid color at index ${String(idx)}`)
		}

		yield color
		idx += delta
	}
}

const navigate = function* (waypoints: Iterator<string>) {
	let next = waypoints.next()
	let distance = 0
	while (!next.done) {
		const destination = (yield distance) as unknown
		if (typeof destination !== 'string' || !COLORS.includes(destination)) {
			throw new Error(`invalid destination: "${String(destination)}"`)
		}

		distance = 0
		do {
			next = waypoints.next()
			distance += 1
		} while (!next.done && next.value !== destination)
	}
}

const walk = function* (program: Iterable<string>): Iterable<[string, number]> {
	const navigator = navigate(iterateWaypoints(1))
	if (navigator.next().done) {
		throw new Error('empty navigator')
	}

	for (const destination of program) {
		const { value: distance, done } = navigator.next(destination)
		if (typeof distance === 'number') {
			yield [destination, distance]
		}
		if (done) {
			break
		}
	}
}

const maximizeDistance = function* (program: string[]): Iterable<string> {
	const waypoints = iterateWaypoints(-1)
	const remainingProgram = [...program]

	let next = waypoints.next()
	while (!next.done && remainingProgram.length > 0) {
		const waypoint = next.value
		const matchingIdx = remainingProgram.indexOf(waypoint)
		if (matchingIdx >= 0) {
			remainingProgram.splice(matchingIdx, 1)
			yield waypoint
		} else {
			next = waypoints.next()
		}
	}
}

const main = async () => {
	const reader = readline.createInterface({ input: process.stdin })
	const readingProgram = readProgram(reader)
	const program = await Array.fromAsync(readingProgram)

	try {
		const path1 = Array.from(walk(program))
		const sum1 = path1.reduce((sum, [, distance]) => sum + distance, 0)
		console.log('\nPART 1\n------\nResult: %d', sum1)

		const path2 = Array.from(walk(maximizeDistance(program)))
		const sum2 = path2.reduce((sum, [, distance]) => sum + distance, 0)
		console.log('\nPART 2\n------\nResult: %d', sum2)
	} catch (err) {
		console.error('unable to read program: %O', err)
	}
}

main().catch((err: unknown) => {
	console.error('unexpected problem: %O', err)
})
