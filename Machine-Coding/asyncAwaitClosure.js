function createAsyncAwaitClosure(url){
    let requestCount = 0;
    return async function (endpoint) {
        requestCount++;
        const url = `${url}{endpoint}`;
        console.log(`Request Url is : ${url}`);

        const response = await fetch(url);
        return response.json();
    };
}


const api = createAsyncAwaitClosure("https://api.example.com");
await api("/users");
await api("/products");


const fns = [];
for(var i = 0; i < arr.length; i++){
    fns.push((function (j){
        return function(){
            return j;
        }
    })(i))
}