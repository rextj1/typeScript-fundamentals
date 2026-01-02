// T is a conventional name for "Type"
function name <T> (firstName: T) {
    console.log(firstName);  
}
name("Toju")
name(123);

interface ApiResponse<Data> {
  status: number;
  data: Data; // Data is generic!
  error?: string;
}

// Now we can reuse this for different data shapes
interface User {
  name: string;
}

interface Product {
  title: string;
  price: number;
}

const userResponse: ApiResponse<User> = {
  status: 200,
  data: { name: "Gemini" }
};

const productResponse: ApiResponse<Product> = {
  status: 200,
  data: { title: "Laptop", price: 999 }
};

interface Lengthy {
  length: number;
}

function logLength<T extends Lengthy>(item: T): void {
  console.log(item.length);
}

logLength("Hello");       // Works (strings have .length)
logLength([1, 2, 3]);    // Works (arrays have .length)
// logLength(123);        // Error: number does not have .length