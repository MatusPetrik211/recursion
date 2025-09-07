function merge(arr1, arr2) {
  let l1 = arr1.length;
  let l2 = arr2.length;

  let res = [];

  let i = 0;
  let j = 0;

  while (i < l1 && j < l2) {
    if (arr1[i] < arr2[j]) {
      res.push(arr1[i]);
      i++;
    } else {
      res.push(arr2[j]);
      j++;
    }
  }

  res.push(...arr1.slice(i, l1));
  res.push(...arr2.slice(j, l2));
  return res;
}

// console.log(merge([2, 5], [6, 7, 8, 12, 15]));

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  let mid = Math.floor(arr.length / 2);
  console.log("first: ", arr.slice(0, mid));
  console.log("last: ", arr.slice(mid, arr.length));
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid, arr.length));
  return merge(left, right);
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
