const removeFromArray = function(arr, num) {
    for (let number of arr) {
        if (number === arr[num]) {
            arr.splice(num - 1, 1);
        } else {
            continue;
        }
    }

    console.log(arr);
};

removeFromArray([1, 2, 3, 4], 3);

// Do not edit below this line
module.exports = removeFromArray;