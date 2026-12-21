// check whether a given number is prime.
// A prime number is a number greater than 1 that is divisible only by 1 and itself.

function isPrime(n) {
  if (!Number.isInteger(n) || n <= 1) {
    return false;
  }

  for (let i = 2; i * i <= n; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false
console.log(isPrime(2)); // true
console.log(isPrime(1)); // false
