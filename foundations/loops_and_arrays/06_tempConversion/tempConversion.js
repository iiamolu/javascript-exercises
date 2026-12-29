let c;
let f;

const convertToCelsius = function(tempF) {
  c = (tempF - 32) / 1.8;
  c = Math.floor(c);

  console.log(c);
};

const convertToFahrenheit = function(tempC) {
  f = (tempC * 1.8) + 32;
  f = Math.floor(f);

  console.log(f);
};

convertToCelsius(32); // fahrenheit to celsius, should return 0

convertToFahrenheit(0); // celsius to fahrenheit, should return 32

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
