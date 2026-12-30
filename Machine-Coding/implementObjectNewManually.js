function implementObjectNewManually(Constructor, ...args) {
    if (typeof Constructor !== "function") {
        throw new TypeError("Constructor must be a function");
    }

    const obj = Object.create(Constructor.prototype);

    const result = Constructor.apply(obj, args);

    if (
        result !== null &&
        (typeof result === "object" || typeof result === "function")
    ) {
        return result;
    }

    return obj;
}