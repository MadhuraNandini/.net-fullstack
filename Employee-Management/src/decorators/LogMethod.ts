
export function LogMethod(
    target: object,
    propertyKey: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: unknown[]) {
        console.log(`Method Executed: ${propertyKey}`);

        return originalMethod.apply(this, args);
    };

    return descriptor;
}
