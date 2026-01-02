// Types are more powerful and flexible. They can describe not only objects, but ANY kind of type.
type User = {
    id: number;
    gender: string;
    hobbies: string[];
    age: number;
    name: string;
    isAdmin?: boolean;
}

type Combined = User & { isAdmin: boolean };

// Works with tuples & advanced types
type ResponseTuple = [number, string];

// typeOf User // users is a value

const users: User[] = [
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
function getUser(id: number, isAdmin: boolean): string {
    const foundUser = users.find(u => u.id === id && u.isAdmin === isAdmin);
    return foundUser ? foundUser.name : "User not found";
}
console.log(getUser(1, false)); // Rex

function getCombinedInfo(user: User): string {
    return `Name: ${user.name}, Admin: ${user.isAdmin}`;
}
console.log(getCombinedInfo(users[0]!)); // Name: Rex, Admin: false

// --- IGNORE ---


