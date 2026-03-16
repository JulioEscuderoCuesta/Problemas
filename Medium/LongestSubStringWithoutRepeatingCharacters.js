/*
Given a string s, find the length of the longest substring without duplicate characters.
*/

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
    let init = 0;
    let end = 0;
    let result = 0;
    let substring = new Set();

    while (end < s.length) {
        let char = s.charAt(end);

        if (!substring.has(char)) {
            substring.add(char);
            end++;
            if (substring.size > result) {
                result = substring.size;
            }
        } else {
            substring.delete(s.charAt(init));
            init++;
        }
    }

    return result;
};

let string1 = "abcabcbb";
console.log(lengthOfLongestSubstring(string1));
let string2 = "bbbbb";
console.log(lengthOfLongestSubstring(string2));
let string3 = " ";
console.log(lengthOfLongestSubstring(string3));
let string4 = "au";
console.log(lengthOfLongestSubstring(string4));