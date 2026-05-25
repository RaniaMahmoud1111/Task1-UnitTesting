import { createArray, random, timeConversion, calculator } from '../assignment.js'

describe('createArray Function', () => {

  it('should return an array', () => {
    expect(Array.isArray(createArray(3))).toBe(true)
  })

  it('when passed 2 should return length 2 and include 0', () => {
    const arr = createArray(2)
    expect(arr.length).toBe(2)
    expect(arr).toContain(0)
  })

  it('when passed 3 should return length 3 and not include 3', () => {
    const arr = createArray(3)
    expect(arr.length).toBe(3)
    expect(arr).not.toContain(3)
  })

})

describe('random Function', () => {

  it('should return a number', () => {
    expect(typeof random(1, 2)).toBe('number')
  })

  it('when passed 5 and 7 should return value between 5 and 7 inclusive', () => {
    const r = random(5, 7)
    expect(r).toBeGreaterThanOrEqual(5)
    expect(r).toBeLessThanOrEqual(7)
  })

  it('when passed a single argument should return NaN', () => {
    expect(Number.isNaN(random(3))).toBe(true)
  })

})

describe('timeConversion Function', () => {

  it('should return a string', () => {
    expect(typeof timeConversion('07:45:54PM')).toBe('string')
  })

  it('converts 07:45:54PM to 19:45:54', () => {
    expect(timeConversion('07:45:54PM')).toBe('19:45:54')
  })

  it('converts 12:00:00AM to 00:00:00', () => {
    expect(timeConversion('12:00:00AM')).toBe('00:00:00')
  })

})

describe('calculator.add Spy Tests', () => {

  it('should be called exactly 2 times with correct arguments', () => {
    spyOn(calculator, 'add')

    calculator.add(1, 2)
    calculator.add(3, 4)

    expect(calculator.add).toHaveBeenCalled()
    expect(calculator.add).toHaveBeenCalledWith(1, 2)
    expect(calculator.add).toHaveBeenCalledTimes(2)
  })

})

// Custom Matcher: toBeSorted
beforeEach(() => {
  jasmine.addMatchers({
    toBeSorted() {
      return {
        compare(actual) {
          const pass = actual.every(
            (val, i, arr) => i === 0 || arr[i - 1] <= val
          )

          const message = pass
            ? `Expected ${JSON.stringify(actual)} not to be sorted`
            : `Expected ${JSON.stringify(actual)} to be sorted`

          return { pass, message }
        }
      }
    }
  })
})

describe('Custom Matcher: toBeSorted', () => {
  it('should verify if the array is sorted', () => {
    expect([1, 2, 3, 4, 5]).toBeSorted()
    expect([5, 3, 4, 1, 2]).not.toBeSorted()
  })
})