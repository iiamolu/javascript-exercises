const repeatString = function(string, num) {
    let newStr = [];

    while (!(num === 0)) {
        if (num > 0) {
            newStr += string;
        } else if (num < 0) {
            console.log("ERROR");
        }

        num--;
    }

    console.log(newStr);
};

repeatString("hey", 3);

// Do not edit below this line
module.exports = repeatString;