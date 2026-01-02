class BankAccount {
  // This shorthand automatically creates the properties and assigns them
  constructor(
    public readonly accountNumber: number,
    private balance: number,
    protected accountHolder: string
  ) {}

  public deposit(amount: number) {
    this.balance += amount;
  }

  public getBalance() {
    console.log(this.balance);
    
    return `Balance: $${this.balance}`;
  }
}

const myAccount = new BankAccount(12345, 1000, "Alex");
myAccount.getBalance();
// console.log(myAccount.balance); // Error: Property 'balance' is private.

// abstract class

abstract class Logger {
  abstract log(message: string): void; // Every logger MUST implement this

  printDate() {
    console.log(new Date().toLocaleString());
  }
}

class FileLogger extends Logger {
  log(message: string) {
    // Logic to save to a file
    console.log(`Writing to file: ${message}`);
  }
}

const u= new FileLogger();
u.log('hello Amanda')

// const logger = new Logger(); // Error: Cannot create an instance of an abstract class.

// interface in classes

interface Encryptable {
  encrypt(): string;
}

class SecretMessage implements Encryptable {
  constructor(private content: string) {}

  encrypt() {
    console.log(this.content);
    
    return btoa(this.content); // Simple base64 encoding
  }
}
const v= new SecretMessage("hello")
v.encrypt()
