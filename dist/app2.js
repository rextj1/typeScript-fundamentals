/**
 * PROFESSIONAL API WRAPPER
 * Demonstrates: Generics, Access Modifiers, Utility Types, and Interfaces.
 */
// 3. The Base API Class
class ApiService {
    // Private: cannot be accessed outside the class
    // Readonly: cannot be changed after initialization
    baseUrl;
    constructor(url) {
        this.baseUrl = url;
    }
    // A Generic GET method
    // Returns a Promise of our Generic ApiResponse
    async getOne(id) {
        try {
            const response = await fetch(`${this.baseUrl}/${id}`);
            const data = await response.json();
            return {
                data: data, // Type Assertion (we trust the API matches our interface)
                error: null,
                status: response.status,
            };
        }
        catch (err) {
            return {
                data: null,
                error: "Failed to fetch data",
                status: 500,
            };
        }
    }
    /**
     * A Generic Update method using Utility Types
     * Partial<T> allows us to send only the fields we want to change
     */
    async update(id, fields) {
        try {
            const response = await fetch(`${this.baseUrl}/${id}`, {
                method: "PATCH",
                body: JSON.stringify(fields),
                headers: { "Content-type": "application/json" },
            });
            const data = await response.json();
            return {
                data: data,
                error: null,
                status: response.status,
            };
        }
        catch (err) {
            return {
                data: null,
                error: "Update failed",
                status: 500,
            };
        }
    }
}
// --- EXECUTION ---
// Initialize the service for 'User' type
const userService = new ApiService("https://jsonplaceholder.typicode.com/users");
async function runDemo() {
    // 1. Fetch a user
    const response = await userService.getOne(1);
    if (response.data) {
        console.log(`User Found: ${response.data.name}`); // Autocomplete works here!
    }
    // 2. Update a user (Only name and email)
    // TypeScript ensures we can't send fields that don't exist in 'User'
    const updateResponse = await userService.update(1, {
        name: "Gemini Pro",
        email: "pro@gemini.ai"
    });
    if (updateResponse.status === 200) {
        console.log("Update successful");
    }
}
runDemo();
export {};
//# sourceMappingURL=app2.js.map