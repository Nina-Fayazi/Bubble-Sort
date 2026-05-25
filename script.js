//         Program
// -----------------------------------
// Input              |   Output
// Array              |   Sorted array

// 1. Start
// 2. Loop through array (i from 0 to n)
// 3. For each i, loop through array (j from 0 to n-i-1)
// 4. If arr[j] > arr[j+1]
//       swap them
// 5. Repeat until array is sorted
// 6. Return array
// 7. End

function bubbleSort(arr) {

    let n = arr.length;

    for (let i = 0; i < n; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            if (arr[j] > arr[j + 1]) {

                // swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    return arr;
}

// Example
console.log(bubbleSort([5, 1, 9, 4, 3, 7]));
// [1, 3, 4, 5, 7, 9]