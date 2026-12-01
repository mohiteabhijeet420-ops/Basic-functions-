// 1. Add two numbers
function add(a: number, b: number): number {
    return a + b;
}    

// 2. Subtract two numbers
function subtract(a: number, b: number): number {
    return a - b;
}   
// 3. Multiply two numbers
function multiply(a: number, b: number): number {
    return a * b;
}           
// 4. Divide two numbers
function divide(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }   
    return a / b;
}

// 5. Reverse a string
function reverseString(str: string): string {
    return str.split('').reverse().join('');
}

//function call / testing
console.log("Addition of 5 and 3:", add(5, 3)); // Output: 8
console.log("Subtraction of 5 and 3:", subtract(5, 3)); // Output: 2
console.log("Multiplication of 5 and 3:", multiply(5, 3)); // Output: 15
console.log("Division of 20 and 4:", divide(20, 4)); // Output: 5
console.log("Reversed string of 'hello':", reverseString("hello")); // Output: "olleh"git add .

