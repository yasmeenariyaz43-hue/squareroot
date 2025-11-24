// Define the arrow function using implicit return as required by the problem
const calculateSquareAndCube = (number) => ({
  square: number * number,
  cube: number * number * number
});

// Example Usage (Input: 5)
const inputNumber = 5;
const result = calculateSquareAndCube(inputNumber);

// Log the output to the console to verify
console.log(`Input: ${inputNumber}`);
console.log(`Output: ${JSON.stringify(result)}`);
// Expected output in console: Output: {"square":25,"cube":125}

// Another example (Input: 10)
const result2 = calculateSquareAndCube(10);
console.log(`\nInput: 10`);
console.log(`Output: ${JSON.stringify(result2)}`);
// Expected output in console: Output: {"square":100,"cube":1000}
