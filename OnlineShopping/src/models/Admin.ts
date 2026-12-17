
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

  
    displayRole(): void {
        console.log("Role: Administrator");
        console.log("Account Status:", this.accountStatus);
    }

  
    addProduct(product: Product): void {

        this.products.push(product);

        console.log(
            product.getProductName() + " added successfully"
        );
    }

  
    updateProduct(productId: number, newPrice: number): void {

        const product = this.products.find(
            p => p.getProductId() === productId
        );

        if (product) {
            product.setPrice(newPrice);
            console.log("Product updated successfully");
        } else {
            console.log("Product not found");
        }
    }

  
    deleteProduct(productId: number): void {

        const index = this.products.findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully");
        } else {
            console.log("Product not found");
        }
    }

    
    getProducts(): Product[] {
        return this.products;
    }
}
