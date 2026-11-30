

function lengthOfLastWord(s) {

    
    let trimmedString = s.trim();
    let words = trimmedString.split(" ");
    let lastWord = words[words.length - 1];
    let length = lastWord.length;
    return length;
}


let s = "Hello World";

// Print results
console.log("Input: " + s);
console.log("Length of last word: " + lengthOfLastWord(s));

