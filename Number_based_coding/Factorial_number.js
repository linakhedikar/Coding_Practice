// calculate the factorial of a given number : Input: n = 5 Output: 120

//using recursion
function factorial(n) {
  if (n == 1 || n == 0) {
    return 1;
  }
  return n * factorial(n - 1);
}

//solution 2
function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}
console.log(factorial(5));
