let numbers = [1, 22, -33, 2, 0, 111, 23, 1.4, 555, 11111, 222234, 349342];
let max = numbers[0];
let index = 0;
let sub = "th"

for (let i = 0; i <= numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
        index = i;
    }
}
let lastTwoDigit = index % 100;
let lastDigit = index % 10;

if (lastTwoDigit === 11 || lastTwoDigit == 12 || lastTwoDigit == 13) {
    sub = "th";
}
else if (lastDigit === 1) {
    sub = "st";
}
else if (lastDigit === 2) {
    sub = "nd";
}
else if (lastDigit === 3) {
    sub = "rd";
}

alert("Max number: " + max + " at " + (index + 1) + sub + " position.");