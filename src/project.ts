interface Success {
  status: "success"; // The discriminant
  data: string;
}

interface Failure {
  status: "error"; // The discriminant
  errorMessage: string;
}

type ApiResponse = Success | Failure;

function handleResponse(response: ApiResponse) {
  if (response.status === "success") {
    // TS knows 'data' exists here, but 'errorMessage' does not
    console.log("Win! " + response.data);
  } else {
    // TS knows 'errorMessage' exists here
    console.error("Fail: " + response.errorMessage);
  }
}

interface Lengthy {
  length: number;
}

function logLength<T extends Lengthy>(item: T): void {
  console.log(item.length);
}

logLength("Hello");       // Works (strings have .length)
logLength([1, 2, 3]);    // Works (arrays have .length)
// logLength(123);        // Error: number does not have .length

// T is a conventional name for "Type"
function identity<T>(arg: T): T {
  return arg;
}

// Usage
let output1 = identity<string>("Hello"); // T becomes 'string'
let output2 = identity<number>(100);     // T becomes 'number'

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

// We only want the title and completed status for a preview
type TodoPreview = Pick<Todo, "title" | "completed">;

// We want a function to update a Todo, but we might only update one field
function updateTodo(id: number, fieldsToUpdate: Partial<Todo>) {
  // Logic here...
}

updateTodo(1, { completed: true }); // Perfectly valid!

interface Car {
  make: string;
  model: string;
  year: number;
}

type CarKeys = keyof Car; // "make" | "model" | "year"

function getCarProperty(car: Car, key: keyof Car) {
  return car[key];
}

type IsString<T> = T extends string ? "Yes" : "No";

type Result1 = IsString<string>; // Result1 is "Yes"
type Result2 = IsString<number>; // Result2 is "No"

type Vertical = "top" | "bottom";
type Horizontal = "left" | "right";

// TypeScript will automatically generate all 4 combinations!
type Alignment = `${Vertical}-${Horizontal}`;

// Alignment is now: "top-left" | "top-right" | "bottom-left" | "bottom-right"