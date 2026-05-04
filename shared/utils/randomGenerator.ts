/**
 * Generates a random numeric string with the specified length.
 * @param {number} length - The length of the random string to generate.
 * @returns {string} The randomly generated numeric string.

 * @example
 * // Returns a random numeric string with 5 digits
 * generateRandomNumericString(5); // Example output: '12321'
 * 
 * // Returns a random numeric string with 1 digit
 * generateRandomNumericString(1); // Example output: '8'
 */

export function generateRandomNumericString(length: number): string {
  const min = Math.pow(10, length - 1); // Minimum value for the specified length
  const max = Math.pow(10, length) - 1; // Maximum value for the specified length
  return (Math.floor(Math.random() * (max - min + 1)) + min).toString();
}

/**
 * Generates a random integer within the specified range.
 * @param max The maximum value for the random number (inclusive).
 * @param min The minimum value for the random number (default is 0).
 * @returns A random integer within the specified range.
 */
export function generateRandomNumberInRange(max: number, min: number = 0): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomString(length = 10): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}


