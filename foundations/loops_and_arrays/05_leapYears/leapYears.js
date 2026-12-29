const leapYears = function(year) {
    let leapYear = false;

    if (year % 4 === 0) {
        leapYear = true;
    } else if (year % 100 === 0 && year % 400 === 0) {
        leapYear = true;
    } else {
        leapYear = false;
    }

    console.log(leapYear);
};

leapYears(2000); // is a leap year: returns true
leapYears(1985); // is not a leap year: returns false

// Do not edit below this line
module.exports = leapYears;
