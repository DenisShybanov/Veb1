function toLetters(text) {
    return text.split('');
}

console.log("Letters:", toLetters("Hello"));

function reverseWord(word) {
    return word.split('').reverse().join('');
}

console.log("Reversed:", reverseWord("JavaScript"));

function isJsFile(filename) {
    return filename.endsWith('.js');
}

console.log("Is JS file:", isJsFile("app.js"));
console.log("Is JS file:", isJsFile("style.css"));

function toWords(sentence) {
    return sentence.split(' ');
}

console.log("Words:", toWords("I love JavaScript"));

function replaceWord(text, oldWord, newWord) {
    return text.replace(oldWord, newWord);
}

console.log("Replace:", replaceWord("Hello world", "world", "Node"));