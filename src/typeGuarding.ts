// Union Types & Type Guarding
function printId(id: number| string| unknown): void {
    if(typeof id === "number" ) console.log(id.toFixed(2));
    if (typeof id === "string") console.log(id.toUpperCase());
    else console.log(id);
    
}

printId([2,3,6]);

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

handleResponse({status: "success", data: "Supperconmando, fire on"})

// 1. Define the specific shapes
interface Square {
  kind: "square"; // Discriminant
  sideLength: number;
}

interface Circle {
  kind: "circle"; // Discriminant
  radius: number;
}

// 2. Create the Union Type
type Shape = Square | Circle;

// 3. The Calculation Function
function calculateArea(shape: Shape): number {
  // We switch on the 'kind' property to narrow the type
  switch (shape.kind) {
    case "square":
      // Inside this block, TS knows 'shape' is a Square
      return shape.sideLength ** 2;

    case "circle":
      // Inside this block, TS knows 'shape' is a Circle
      return Math.PI * (shape.radius ** 2);

    default:
      // This part is for "Exhaustive Checking" 
      // It ensures we handled every possible shape in the Union
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

// Testing the code
const myCircle: Circle = { kind: "circle", radius: 10 };
console.log(calculateArea(myCircle)); // ~314.15