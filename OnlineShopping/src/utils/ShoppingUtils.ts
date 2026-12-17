
export namespace ShoppingUtils {

    // Calculate discount
    export function calculateDiscount(
        amount: number,
        percentage: number
    ): number {

        return amount - (amount * percentage / 100);
    }

    // Calculate total price
    export function calculateTotal(
        price: number,
        quantity: number
    ): number {

        return price * quantity;
    }

    // Generate order ID
    export function generateOrderId(): string {

        return "ORD" + Date.now();
    }
}
