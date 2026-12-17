
import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Order } from "./models/Order";
import { Storage } from "./generics/Storage";


const admin = new Admin(
    101,
    "Madhura",
    "admin@gmail.com"
);


const customer = new Customer(
    201,
    "Nandini",
    "customer@gmail.com"
);

console.log("========== USER DETAILS ==========");

admin.login();
admin.displayRole();

customer.login();
customer.displayRole();

const laptop = new Product(1, "Laptop", 75000);
const mobile = new Product(2, "Mobile", 25000);
const headphones = new Product(3, "Headphones", 2000);

console.log("\n========== ADMIN OPERATIONS ==========");


admin.addProduct(laptop);
admin.addProduct(mobile);
admin.addProduct(headphones);


admin.updateProduct(2, 30000);

admin.deleteProduct(3);


const products = admin.getProducts();

console.log("\n========== CUSTOMER OPERATIONS ==========");

customer.setAvailableProducts(products);
customer.viewProducts(products);

customer.placeOrder("Laptop");

customer.placeOrder("Mobile", 2);

customer.placeOrder("Laptop", 2, "SAVE10");


console.log("\n========== GENERIC STORAGE ==========");

const productStorage = new Storage<Product>();

productStorage.addItem(laptop);
productStorage.addItem(mobile);

console.log("Stored Products:");
productStorage.getAllItems().forEach(product => {
    product.displayProduct();
});

const customerStorage = new Storage<Customer>();

customerStorage.addItem(customer);

console.log("Stored Customers:");
console.log(customerStorage.getAllItems());


const orderStorage = new Storage<Order>();

customer.getOrders().forEach(order => {
    orderStorage.addItem(order);
});

console.log("Stored Orders:");
console.log(orderStorage.getAllItems());

console.log("\n========== APPLICATION COMPLETED ==========");
