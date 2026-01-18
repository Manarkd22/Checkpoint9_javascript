// Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters in a String
function countCharacters(str) {
    return str.length;
}

// Capitalize the First Letter of Each Word
function capitalizeWords(sent) {
    return sent.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
