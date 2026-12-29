const sumAll = function(int1, int2) {
    let sum = 0;

    if (int1 < 0 || int2 < 0) {
        console.log("ERROR");
    } else if (!(Number.isInteger(int1) && typeof val !== "string")) {
        console.log("ERROR");
    } else if (!(Number.isInteger(int2) && typeof val !== "string")) {
        console.log("ERROR");
    } else {
        for (let i = int1; i <= int2; i++) {
            sum += i;
        }
    }

    console.log(sum);
};

sumAll(1, 4);

// Do not edit below this line
module.exports = sumAll;