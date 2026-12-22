// An Armstrong number is a number equal to the sum of each of its digits raised to the power of the total number of digits.

// For example, 153 has 3 digits.

// 1^3 +5^3 +3^3 =1+125+27=153

function isArmstrong(num) {
  let original = num;
  let digits = String(num).length;
  let sum = 0;
  while (num > 0) {
    let digit = num % 10;
    sum += digit ** digits;
    num = Math.floor(num / 10);
  }
  return sum === original;
}
console.log(isArmstrong(153)); // true
console.log(isArmstrong(123)); // false
console.log(isArmstrong(9474)); // true
