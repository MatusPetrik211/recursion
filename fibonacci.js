function iterativeFibonacci(num) {
  if (num <= 0) return;
  if (num === 1) return [0];
  if (num === 2) return [0, 1];

  const res = [0, 1];

  for (let i = 2; i < num; i++) {
    res.push(res[i - 2] + res[i - 1]);
  }

  return res;
}

function recursiveFibonacci(num) {
  console.log("This was printed recursively");
  if (num <= 0) return [];
  if (num === 1) return [0];
  if (num === 2) return [0, 1];

  let res = recursiveFibonacci(num - 1);
  res.push(res[num - 2] + res[num - 3]);

  return res;
}

console.log(iterativeFibonacci(8));
console.log(recursiveFibonacci(8));
