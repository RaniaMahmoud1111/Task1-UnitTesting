
//problem 1:
/**
 * Create an array with the specific length. the array elements will be from 0 to the length(value of length not included) .
 * @return {Array<number>} an array with the specified length.
 * @param {number} length number of elements
 * @example createArray(3) => [0,1,2]
 * @example createArray(5) => [0,1,2,3,4]
 */

export function createArray(length) {
  return Array.from(Array(length).keys());
}


// test cases:
/* 
    1-test that the return value of type array
    2-test if we pass 2 it will return array of length 2 and test it includes 0
    3-test if we pass 3 it will return array of length 3 and test it doesn't include 3
*/


//problem 2:
/**
 * Generate a random non-floating number within the range limits arguments.
 * @return {number} a random number in range of min and max (including min and max).
 * @param {number} min starting of the range
 * @param {number} max end of the range 
 * @example random(2,9) => a random number in range (2,3,4,...,9)
 */
export function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
// test cases:
/* 
    1-test that the return value is a number
    2-test if we pass 5,7 it will return a number >= 5 and <= 7
    3-test if we pass 3 it will return NaN
*/
// /////////////////////////////////////////////////////////////////////////////////////////
// problem 3

/**
 * Converts a 12-hour AM/PM time format string to a 24-hour time format.
 *
 * This function takes a time string formatted as "hh:mm:ssAM" or "hh:mm:ssPM" and converts it to the 
 * equivalent 24-hour format. It handles cases such as "12:xx:xxAM" (which is midnight) and "12:xx:xxPM" 
 * (which is noon) appropriately.
 *
 * @param {string} time - representing time in the format "hh:mm:ssAM" or "hh:mm:ssPM".
 * @returns {string} The converted time in the 24-hour format "HH:mm:ss".
 *
 * @example
 * timeConversion("07:45:54PM"); // Returns "19:45:54"
 * timeConversion("12:00:00AM"); // Returns "00:00:00" midnight
 */
export function timeConversion(time) {
  let hours = time.substring(0, 2);
  let restOfTime = time.substring(2, time.length - 2); // Extract only the time part
  let period = time.slice(-2); // AM or PM

  if (period === "PM" && hours !== "12") {
    hours = String(Number(hours) + 12);
  } else if (period === "AM" && hours === "12") {
    hours = "00";
  }

  return hours + restOfTime;
}

 // test cases:
/* 
1-test that the function return type will be a string
2-test that the function takes "07:45:54PM" and return "19:45:54" which hasn't "AM" or "PM"
2-test that the function takes "12:00:00AM" and return "00:00:00"*/



/////////////////////////////////////////////////////////////////////////////////

export const calculator = {

  add(a, b) {
    return a + b;
  },

  multiply(a, b) {
    return a * b;
  }

}; 

// Write Jasmine tests to:

// 1- Spy on add() function
// 2- Verify the function was called
// 3- Verify it was called with correct arguments
// 4- Verify it was called exactly 2 times

////////////////////////////////////////////////////////////////////////////////////////////////
/* 
Bonus
Task: Create a custom Jasmine matcher to check if an array is sorted in ascending order.
🔹 Hint: Use jasmine.addMatchers().

describe("Custom Matcher: toBeSorted", () => {
  it("should verify if the array is sorted", () => {
    expect([1, 2, 3, 4, 5]).toBeSorted();
    expect([5, 3, 4, 1, 2]).not.toBeSorted();
  });
});

 */
