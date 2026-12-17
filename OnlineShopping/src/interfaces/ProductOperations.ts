
export interface ProductOperations {
    addProduct(product: any): void;
    updateProduct(productId: number, newPrice: number): void;
    deleteProduct(productId: number): void;
}
