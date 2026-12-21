function findSecondLargest(arr) {
  //initialize two variables, largest and secondLargest, with -Infinity so that any valid number in the array can be compared with them.
 
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
      secondLargest = arr[i];
    }
  }
  
  if (secondLargest === -Infinity) {
    return null;
  }
  return secondLargest;
  
}
console.log(findSecondLargest([10, 5, 30, 20])); //20
console.log(findSecondLargest([10, 10]));        // null
console.log(findSecondLargest([5]));             // null
console.log(findSecondLargest([]));              // null
