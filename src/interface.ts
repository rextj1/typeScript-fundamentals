// union
// let gender: "male" | "female";
// gender = 'male';

// type Gender ="male" | "female";
// let Gender: Gender = 'male';

// console.log(Gender);

interface User {
    id: number;
    name: string;
    email: Array<string>;
    password: string;
    age?: number; // optional property
    DateofBirth: Date | null;
    isAdmin: boolean;
    readonly createdAt: Date;
    verifyPassword(password: string): boolean;
    verifyEmail(email: string): string; // optional method
}

const user1: User = {
    id: 1,
    name: "John Doe",
    email: ["tojufutghe@gmail.com", "rextj121@gmail.com"],
    password: "securePassword123",
    age: 30,
    DateofBirth: new Date("1993-06-15"),
    isAdmin: false,
    createdAt: new Date("2024-01-01"),
    verifyPassword(password: string): boolean {
        return this.password === password;
    },
    verifyEmail(email: string): string {
        return this.email.includes(email)
            ? "Email verified."
            : "Email not found.";
    }
};

const usedPasswords = new Set<string>();

function register(password: string) {
  if (usedPasswords.has(password)) {
    throw new Error("Password already used");
  }

  usedPasswords.add(password);
  return "Registered successfully";
}

register("securePassword123");

console.log(user1.verifyEmail("tojufutghe@gmail.com"));