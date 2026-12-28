function createSecretHolder(initialSecret){
    let secret =  initialSecret;
    return {
        setSecret(newSecret){
            secret = newSecret;
        },
        getSecret(){
            return secret;
        }
    }
}

const holder = createSecretHolder("launch code-42");
console.log(holder.getSecret());
holder.setSecret("new-code");
console.log(holder.getSecret());
console.log(holder.secret);

