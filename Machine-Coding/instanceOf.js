function instanceOf(obj, Constructor){
    let proto = Object.getPrototypeOf(obj);
    while(proto !== null){
        if(proto == Constructor.prototype) return true;
        proto = Object.getPrototypeOf(proto);
    }
    return false;
}