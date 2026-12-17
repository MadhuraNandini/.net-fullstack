
class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    makePayment(payment: Payment): void {
        console.log("Customer Name:", this.name);
        payment.pay();
    }
}

class Payment {
    amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    pay(): void {
        console.log("Payment Amount:", this.amount);
    }
}

class UPI extends Payment {
    upiId: string;

    constructor(amount: number, upiId: string) {
        super(amount);
        this.upiId = upiId;
    }

    override pay(): void {
        console.log("UPI ID:", this.upiId);
        console.log("Payment using UPI:", this.amount);
    }
}

class CreditCard extends Payment {
    cardNumber: number;

    constructor(amount: number, cardNumber: number) {
        super(amount);
        this.cardNumber = cardNumber;
    }

    override pay(): void {
        console.log("Card Number:", this.cardNumber);
        console.log("Payment using Credit Card:", this.amount);
    }
}

class NetBanking extends Payment {
    bankName: string;

    constructor(amount: number, bankName: string) {
        super(amount);
        this.bankName = bankName;
    }

    override pay(): void {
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
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    placeOrder(restaurant: Restaurant): void {
        console.log("Customer Name:", this.name);
        restaurant.prepareFood();
    }
}

class Restaurant {
    restaurantName: string;

    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }

    prepareFood(): void {
        console.log("Restaurant Preparing Food");
    }
}

class PizzaRestaurant extends Restaurant {
    pizzaType: string;

    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}

class BiryaniRestaurant extends Restaurant {
    biryaniType: string;

    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}

class BurgerRestaurant extends Restaurant {
    burgerType: string;

    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }

    override prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}

const foodCustomer = new FoodCustomer(101, "Madhura");


console.log("----- Pizza Order -----");
foodCustomer.placeOrder(
    new PizzaRestaurant("Dominos", "Cheese Pizza")
);


console.log("----- Biryani Order -----");
foodCustomer.placeOrder(
    new BiryaniRestaurant("Paradise", "Chicken Biryani")
);


console.log("----- Burger Order -----");
foodCustomer.placeOrder(
    new BurgerRestaurant("Burger King", "Veg Burger")
);

export {};
