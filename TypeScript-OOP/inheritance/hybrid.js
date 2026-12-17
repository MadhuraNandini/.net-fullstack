"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
class Student extends Person {
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log("Roll Number:", this.rollNo);
        console.log("Attending Class");
    }
}
class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log("Teaching Subject:", this.subject);
    }
}
class ResearchStudent extends Student {
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log("Research Topic:", this.researchTopic);
    }
    submitThesis() {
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
const researcher = new ResearchStudent("Madhura", 22, 102, "Machine Learning");
console.log("----- Research Student -----");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();
// E-Commerce Application
class User {
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    login() {
        console.log(this.name, "Logged In");
    }
    logout() {
        console.log(this.name, "Logged Out");
    }
}
class Customer extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    placeOrder() {
        console.log("Customer Placed Order");
    }
    viewOrders() {
        console.log("Viewing Customer Orders");
    }
}
class Seller extends User {
    constructor(userId, name) {
        super(userId, name);
    }
    addProduct() {
        console.log("Product Added");
    }
    manageProducts() {
        console.log("Managing Products");
    }
}
class PremiumCustomer extends Customer {
    constructor(userId, name, discount) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount() {
        console.log("Discount:", this.discount, "%");
    }
}
class PremiumBuyer extends PremiumCustomer {
    constructor(userId, name, discount, membership) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct() {
        console.log("Product Purchased");
    }
    makePayment() {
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
