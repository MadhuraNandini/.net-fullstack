
import { User } from "./User";
import { Product } from "./Product";
import { Order } from "./Order";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {

    private orders: Order[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log("Role: Customer");
    }

    viewProducts(products: Product[]): void {

        console.log("\nAvailable Products:");

        products.forEach(product => {
            product.displayProduct();
        });
    }

    placeOrder(productName: string): void;

   
    placeOrder(productName: string, quantity: number): void;

   
    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

 
    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        const product = this.availableProducts.find(
            p => p.getProductName() === productName
        );

        if (!product) {
            console.log("Product not found!");
            return;
        }

        let total = ShoppingUtils.calculateTotal(
            product.getPrice(),
            quantity
        );

        if (couponCode === "SAVE10") {
            total = ShoppingUtils.calculateDiscount(total, 10);
        }

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName: productName,
            quantity: quantity,
            totalAmount: total,
            couponCode: couponCode
        };

        this.orders.push(order);

        console.log("\nOrder Placed Successfully!");
        console.log("Order ID:", order.orderId);
        console.log("Customer:", this.name);
        console.log("Product:", productName);
        console.log("Quantity:", quantity);
        console.log("Coupon:", couponCode ?? "No Coupon");
        console.log("Total Amount: Rs.", total);
    }

  
    private availableProducts: Product[] = [];

    setAvailableProducts(products: Product[]): void {
        this.availableProducts = products;
    }

    getOrders(): Order[] {
        return this.orders;
    }
}
