// Type annotations
let Name: string = "John";
let Age: number = 25;
let IsActive: boolean = true;
let Numbers: number[] = [1, 2, 3];
let Mixed: any = "can be anything"; // Avoid when possible

// Type inference (TypeScript guesses the type)
let City: string = "NYC"; // Type: string
let Count: number = 42;   // Type: number

// Union types (multiple possibilities)
let Id: string | number = "abc123";
Id = 456; // Also works

// Template strings
console.log(`My name is ${Name}, I'm ${Age}`);

// Const and Let
const BirthYear: number = 1995; // Cannot change
let CurrentYear: number = 2024;

// Null and Undefined
let Data: string | null = null;
let Optional: string | undefined = undefined;

// Void (for functions that return nothing)
function logMessage(msg: string): void {
    console.log(msg);
}

// Never (function never returns)
function throwError(message: string): never {
    throw new Error(message);
}