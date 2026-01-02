function handleResponse(response) {
    if (response.status === "success") {
        // TS knows 'data' exists here, but 'errorMessage' does not
        console.log("Win! " + response.data);
    }
    else {
        // TS knows 'errorMessage' exists here
        console.error("Fail: " + response.errorMessage);
    }
}
function logLength(item) {
    console.log(item.length);
}
logLength("Hello"); // Works (strings have .length)
logLength([1, 2, 3]); // Works (arrays have .length)
// logLength(123);        // Error: number does not have .length
// T is a conventional name for "Type"
function identity(arg) {
    return arg;
}
// Usage
let output1 = identity("Hello"); // T becomes 'string'
let output2 = identity(100); // T becomes 'number'
// We want a function to update a Todo, but we might only update one field
function updateTodo(id, fieldsToUpdate) {
    // Logic here...
}
updateTodo(1, { completed: true }); // Perfectly valid!
function getCarProperty(car, key) {
    return car[key];
}
export {};
// Alignment is now: "top-left" | "top-right" | "bottom-left" | "bottom-right"
//# sourceMappingURL=project.js.map