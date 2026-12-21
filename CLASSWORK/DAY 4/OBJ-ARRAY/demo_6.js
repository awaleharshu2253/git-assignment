const arr = [1, 2, 3, 4, 5];
//square of all numbers
arr.map((e) => e * 2).forEach((e) => console.log(e));

arr.map((e) => "JS - " + e).forEach((e) => console.log(e))


arr
  .filter((e) => e % 2 != 0)
  .map((e) => e * e)
  .forEach((e) => console.log(e))