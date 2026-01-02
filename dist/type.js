// typeOf User // users is a value
const users = [
    {
        id: 1,
        gender: "male",
        hobbies: ["reading", "gaming"],
        age: 25,
        name: "Rex",
        isAdmin: false
    },
    {
        id: 2,
        gender: "female",
        hobbies: ["playing", "running"],
        age: 26,
        name: "Toju",
        isAdmin: true
    }
];
function getUser(id, isAdmin) {
    const foundUser = users.find(u => u.id === id && u.isAdmin === isAdmin);
    return foundUser ? foundUser.name : "User not found";
}
console.log(getUser(1, false)); // Rex
function getCombinedInfo(user) {
    return `Name: ${user.name}, Admin: ${user.isAdmin}`;
}
console.log(getCombinedInfo(users[0])); // Name: Rex, Admin: false
export {};
// --- IGNORE ---
//# sourceMappingURL=type.js.map