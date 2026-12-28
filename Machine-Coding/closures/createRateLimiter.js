function rateLimiter(maxCalls, time){
    let firstCall = null;
    let calls = 0;
    return function(...args){
        let now = Date.now();
        if(firstCall == null || now - firstCall >= time){
            firstCall = now;
            calls = 0;
        }
        if(calls >= maxCalls ) return "Rate limited";
        calls++;
        console.log("Query: ", args);
        return true;
    }
}
function dynamicRateLimiter(maxCalls, time){
    let records = [];
    return function(...args){
        let now = Date.now();
        while(records.length > 0 && (now - records[0] > time)){
            records.shift();
        }
        if(records.length >= maxCalls) return false;
        records.push(now);
        console.log("Query: ", args);
        return true;
    }
}


const x = dynamicRateLimiter(10, 3000);
x("Hi");
x("Hi i");
x("Hi i m");
setTimeout(() => {}, 3000);
x("Hi i m good");
x("Hi i m good boy");