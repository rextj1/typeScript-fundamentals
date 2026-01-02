class BankAccount {
    accountNumber;
    balance;
    accountHolder;
    // This shorthand automatically creates the properties and assigns them
    constructor(accountNumber, balance, accountHolder) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.accountHolder = accountHolder;
    }
    deposit(amount) {
        this.balance += amount;
    }
    getBalance() {
        console.log(this.balance);
        return `Balance: $${this.balance}`;
    }
}
const myAccount = new BankAccount(12345, 1000, "Alex");
myAccount.getBalance();
// console.log(myAccount.balance); // Error: Property 'balance' is private.
// abstract class
class Logger {
    printDate() {
        console.log(new Date().toLocaleString());
    }
}
class FileLogger extends Logger {
    log(message) {
        // Logic to save to a file
        console.log(`Writing to file: ${message}`);
    }
}
const u = new FileLogger();
u.log('hello Amanda');
class SecretMessage {
    content;
    constructor(content) {
        this.content = content;
    }
    encrypt() {
        console.log(this.content);
        return btoa(this.content); // Simple base64 encoding
    }
}
const v = new SecretMessage("hello");
v.encrypt();
export {};
//# sourceMappingURL=class.js.map