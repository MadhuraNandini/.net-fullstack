
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log("Attending Class");
    }
}

class Teacher extends Person {
    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log("Teaching Subject:", this.subject);
    }
}

interface Researcher {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        researchTopic: string
    ) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    conductResearch(): void {
        console.log("Research Topic:", this.researchTopic);
    }

    submitThesis(): void {
        console.log("Thesis Submitted");
    }
}


const student = new Student("Ravi", 21, 101);

console.log("----- Student -----");
student.displayDetails();
student.attendClass();


const teacher = new Teacher("Keerthi", 35, "Computer Science");

console.log("----- Teacher -----");
teacher.displayDetails();
teacher.teach();


const researcher = new ResearchStudent(
    "Madhura",
    22,
    102,
    "Machine Learning"
);

console.log("----- Research Student -----");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();


// E-Commerce Application

class User {
    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(this.name, "Logged In");
    }

    logout(): void {
        console.log(this.name, "Logged Out");
    }
}

class Customer extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    placeOrder(): void {
        console.log("Customer Placed Order");
    }

    viewOrders(): void {
        console.log("Viewing Customer Orders");
    }
}

class Seller extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    addProduct(): void {
        console.log("Product Added");
    }

    manageProducts(): void {
        console.log("Managing Products");
    }
}

class PremiumCustomer extends Customer {
    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log("Discount:", this.discount, "%");
    }
}

interface Payable {
    makePayment(): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;

    constructor(
        userId: number,
        name: string,
        discount: number,
        membership: string
    ) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log("Product Purchased");
    }

    makePayment(): void {
        console.log("Payment Completed");
    }
}

const user = new User(1, "Ravi");

console.log("----- User -----");
user.login();
user.logout();

const customer = new Customer(2, "Krishna");

console.log("----- Customer -----");
customer.login();
customer.placeOrder();
customer.viewOrders();


const seller = new Seller(3, "Arjun");

console.log("----- Seller -----");
seller.login();
seller.addProduct();
seller.manageProducts();


const premium = new PremiumCustomer(4, "Madhura", 20);

console.log("----- Premium Customer -----");
premium.placeOrder();
premium.applyDiscount();


const buyer = new PremiumBuyer(5, "Nandini", 25, "Gold");

console.log("----- Premium Buyer -----");
buyer.login();
buyer.buyProduct();
buyer.applyDiscount();
buyer.makePayment();

export {};
