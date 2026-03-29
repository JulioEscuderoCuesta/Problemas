/*
Given a signed 32-bit integer x, return x with its digits reversed. 
If reversing x causes the value to go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.
Assume the environment does not allow you to store 64-bit integers (signed or unsigned).
*/

/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
    let result = "";
    let input = '' + x + '';
    let isNegative = input.charAt(0) === '-';

    if (isNegative) {
        input = input.slice(1);
    }

    for (let i = input.length - 1; i >= 0; i--) {
        let char = input[i];
        if (result.length !== 0 || char !== '0')
            result += char;
    }

    result = isNegative ? Number('-' + result) : Number(result);

    if (result > 2 ** 31 || result < (-2) ** 31) {
        return 0;
    }

    return result;
};

// Best solution
/*var reverse = function (x) {
    let sign = x < 0 ? -1 : 1;

    let reversed = Math.abs(x).toString().split("").reverse().join("");

    let result = sign * Number(reversed);

    if (result < -(2 ** 31) || result > (2 ** 31 - 1)) {
        return 0;
    }

    return result;
};*/

// Without convertir to String
/*var reverse = function (x) {
    let result = 0;

    while (x !== 0) {
        let digit = x % 10;

        x = (x / 10) | 0;

        result = result * 10 + digit;


        if (result > 2147483647 || result < -2147483648) {
            return 0;
        }
    }

    return result;
};*/

console.log(reverse(123));
console.log(reverse(-123));
console.log(reverse(120));

console.log(reverse(1534236469));