
export function Required(
    target: object,
    propertyKey: string
): void {

    const values = new WeakMap<object, unknown>();

    Object.defineProperty(target, propertyKey, {
        get: function () {
            return values.get(this);
        },

        set: function (value: unknown) {

            if (
                value === undefined ||
                value === null ||
                (typeof value === "string" && value.trim() === "")
            ) {
                console.log(
                    `Validation Failed: ${propertyKey} is required`
                );
                return;
            }

            values.set(this, value);

            console.log(
                `Validation Passed: ${propertyKey}`
            );
        },

        enumerable: true,
        configurable: true
    });
}
