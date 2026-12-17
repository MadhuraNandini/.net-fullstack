
export function LogClass(constructor: Function): void {
    console.log("================================");
    console.log("Class Decorator Executed!");
    console.log("Class Name:", constructor.name);
    console.log("================================");
}
