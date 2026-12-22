// capitalize the first letter of every word while keeping the remaining letters unchanged
// Input: hello world how are you
// Output: Hello World How Are You

// function capitalizeWords(str) {
//   return str
//     .split(" ")
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

//solution 2
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let capitalized = word.charAt(0).toUpperCase() + word.slice(1);

    result.push(capitalized);
  }
  return result.join(" ");
}

console.log(capitalizeWords("hello world how are you"));
