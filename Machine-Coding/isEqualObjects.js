function isEqual(a,b){
    if (Object.is(a,b)) return true;

    if(typeof a !== "object" || a == null || typeof b !== "object" || typeof b === null) return false;

    if(a.constructor !== b.constructor) return false;

    if(a instanceof Date){
        return a.getTime() === b.getTime();
    }

    if( b instanceof RegExp){
        return a.toString() === b.toString();
    }

    const keysA = Reflect.ownKeys(a);
    const keysB = Reflect.ownKeys(b);

    if(keysA.length !==  keysB.length) return false;

    for(const key of keysA){
        if(!keysB.includes(key)) return false;

        if(!isEqual(a[key], b[key])) return false;
    }
    return true;
}

const obj1 = {
    name: "John",
    address: {
        city: "Delhi",
        location: {
            area: "Dwarka",
            pincode: 110075
        }
    }
};

const obj2 = {
    name: "John",
    address: {
        city: "Delhi",
        location: {
            area: "Dwarka",
            pincode: 110075
        }
    }
};

console.log(isEqual(obj1, obj2));