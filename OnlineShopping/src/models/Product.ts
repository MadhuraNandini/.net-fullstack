
export class Product {

    private productId: number;
    private productName: string;
    private price: number = 0;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }


    getProductId(): number {
        return this.productId;
    }

    getProductName(): string {
        return this.productName;
    }

    getPrice(): number {
        return this.price;
    }

  
    setProductName(productName: string): void {
        this.productName = productName;
    }

    setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Price cannot be negative");
        }

        this.price = price;
    }

    displayProduct(): void {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
    }
}
