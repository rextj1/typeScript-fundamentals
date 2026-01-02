// union
// let gender: "male" | "female";
// gender = 'male';
const user1 = {
    id: 1,
    name: "John Doe",
    email: ["tojufutghe@gmail.com", "rextj121@gmail.com"],
    password: "securePassword123",
    age: 30,
    DateofBirth: new Date("1993-06-15"),
    isAdmin: false,
    createdAt: new Date("2024-01-01"),
    verifyPassword(password) {
        return this.password === password;
    },
    verifyEmail(email) {
        return this.email.includes(email)
            ? "Email verified."
            : "Email not found.";
    }
};
const usedPasswords = new Set();
function register(password) {
    if (usedPasswords.has(password)) {
        throw new Error("Password already used");
    }
    usedPasswords.add(password);
    return "Registered successfully";
}
register("securePassword123");
console.log(user1.verifyEmail("tojufutghe@gmail.com"));
export {};
//# sourceMappingURL=interface.js.map