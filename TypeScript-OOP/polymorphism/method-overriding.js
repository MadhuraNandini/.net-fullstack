"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    makePayment(payment) {
        console.log("Customer Name:", this.name);
        payment.pay();
    }
}
class Payment {
    constructor(amount) {
        this.amount = amount;
    }
    pay() {
        console.log("Payment Amount:", this.amount);
    }
}
class UPI extends Payment {
    constructor(amount, upiId) {
        super(amount);
        this.upiId = upiId;
    }
    pay() {
        console.log("UPI ID:", this.upiId);
        console.log("Payment using UPI:", this.amount);
    }
}
class CreditCard extends Payment {
    constructor(amount, cardNumber) {
        super(amount);
        this.cardNumber = cardNumber;
    }
    pay() {
        console.log("Card Number:", this.cardNumber);
        console.log("Payment using Credit Card:", this.amount);
    }
}
class NetBanking extends Payment {
    constructor(amount, bankName) {
        super(amount);
        this.bankName = bankName;
    }
    pay() {
        console.log("Bank Name:", this.bankName);
        console.log("Payment using Net Banking:", this.amount);
    }
}
const customer1 = new Customer(101, "Madhura");
console.log("----- UPI Payment -----");
customer1.makePayment(new UPI(5000, "madhura@upi"));
console.log("----- Credit Card Payment -----");
customer1.makePayment(new CreditCard(7000, 12345678));
console.log("----- Net Banking Payment -----");
customer1.makePayment(new NetBanking(9000, "SBI"));
class FoodCustomer {
    constructor(customerId, name) {
        this.customerId = customerId;
        this.name = name;
    }
    placeOrder(restaurant) {
        console.log("Customer Name:", this.name);
        restaurant.prepareFood();
    }
}
class Restaurant {
    constructor(restaurantName) {
        this.restaurantName = restaurantName;
    }
    prepareFood() {
        console.log("Restaurant Preparing Food");
    }
}
class PizzaRestaurant extends Restaurant {
    constructor(restaurantName, pizzaType) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}
class BiryaniRestaurant extends Restaurant {
    constructor(restaurantName, biryaniType) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}
class BurgerRestaurant extends Restaurant {
    constructor(restaurantName, burgerType) {
        super(restaurantName);
        this.burgerType = burgerType;
    }
    prepareFood() {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}
const foodCustomer = new FoodCustomer(101, "Madhura");
console.log("----- Pizza Order -----");
foodCustomer.placeOrder(new PizzaRestaurant("Dominos", "Cheese Pizza"));
console.log("----- Biryani Order -----");
foodCustomer.placeOrder(new BiryaniRestaurant("Paradise", "Chicken Biryani"));
console.log("----- Burger Order -----");
foodCustomer.placeOrder(new BurgerRestaurant("Burger King", "Veg Burger"));
