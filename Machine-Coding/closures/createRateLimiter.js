function createRateLimiter(maxCalls, timeLimit){
    let callCount = 0;
    let windowStart = Date.now();
    return function(){
        let now = Date.now();
        if(now - windowStart >= timeLimit){
            callCount = 0;
            windowStart = now;
        }
        if((callCount >=maxCalls )){
            return "Rate limited";
        }
        ++callCount;
        return true;
    }
}

const limiter = createRateLimiter(3, 1000);
console.log(limiter()); // true
console.log(limiter()); // true
console.log(limiter()); // true
console.log(limiter()); // false

setTimeout(() => console.log(limiter()), 1100); // true, new window