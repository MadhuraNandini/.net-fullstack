
class BankAccount {
    accountNumber: number;
    balance: number;

    constructor(accountNumber: number, balance: number) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance = this.balance + amount;
        console.log("Deposited Amount:", amount);
        console.log("Balance:", this.balance);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance = this.balance - amount;
            console.log("Withdrawn Amount:", amount);
            console.log("Remaining Balance:", this.balance);
        } else {
            console.log("Insufficient Balance");
        }
    }
}

class SavingsAccount extends BankAccount {
    interestRate: number;

    constructor(
        accountNumber: number,
        balance: number,
        interestRate: number
    ) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    calculateInterest(): void {
        let interest = (this.balance * this.interestRate) / 100;
        console.log("Interest:", interest);
    }
}

class CurrentAccount extends BankAccount {
    overdraftLimit: number;

    constructor(
        accountNumber: number,
        balance: number,
        overdraftLimit: number
    ) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    checkOverdraft(): void {
        console.log("Overdraft Limit:", this.overdraftLimit);
        console.log(
            "Available Amount:",
            this.balance + this.overdraftLimit
        );
    }
}


const savings = new SavingsAccount(1001, 20000, 5);

console.log("----- Savings Account -----");
savings.deposit(5000);
savings.withdraw(2000);
savings.calculateInterest();

const current = new CurrentAccount(2001, 30000, 10000);

console.log("----- Current Account -----");
current.deposit(3000);
current.withdraw(5000);
current.checkOverdraft();

export {};
