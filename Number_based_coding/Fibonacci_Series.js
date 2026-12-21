// Write a JavaScript program to print the first n numbers of the Fibonacci series.
// In the Fibonacci series, each number is the sum of the previous two numbers.
// Example: Input: n = 7  //0 1 1 2 3 5 8

function fibonacci(n) {
  let a = 0;
  let b = 1;

  for (let i = 0; i < n; i++) {
    console.log(a);

    let next = a + b;
    a = b;
    b = next;
  }
}

fibonacci(7);
