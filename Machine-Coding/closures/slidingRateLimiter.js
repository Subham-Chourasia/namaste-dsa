function slidingRateLimiter(maxCalls, timelimit){
    let timeStamps = [];
    return function(){
        let now = Date.now();
        while(timeStamps.length && now - timeStamps[0] >= timelimit){
            timeStamps.shift();
        }
        if(timeStamps.length >= maxCalls) return false;

        timeStamps.push(now);

        return true;


    }
}