function deepClone(val, seen = new WeakMap()){
    if(typeof val !== "object" || val == null) return val;

    if(val instanceof Date) return new Date(val);
    if(val instanceof RegExp) return new RegExp(val.source, val.flags);

    if(seen.has(val)) return seen.get(value);
    const result = Array.isArray(val) ? [] : {};
    seen.set(val, result);


    for(const key of Reflect.ownKeys(val)){
        result[key] = deepClone(val[key], seen);
    }
}
console.log(deepClone(obj));
const obj = {
    name: "Subham",
    age: 25,

    address: {
        city: "Delhi",
        country: "India"
    },

    skills: ["JavaScript", "React"],

    joiningDate: new Date("2026-01-01"),

    pattern: /hello\d+/gi,

    self: [Circular]
}