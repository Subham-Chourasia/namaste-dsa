function reverseWord(str){
    return  str.trim().split(/\s+/).reverse().joins(" ");
}