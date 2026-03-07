/*Write code that enhances all arrays such that you can call the snail(rowsCount, colsCount) 
method that transforms the 1D array into a 2D array organised in the pattern known as snail traversal order.
Invalid input values should output an empty array.If rowsCount * colsCount !== nums.length, the input is considered invalid.
Snail traversal order starts at the top left cell with the first value of the current array.
It then moves through the entire first column from top to bottom, 
followed by moving to the next column on the right and traversing it from bottom to top.
This pattern continues, alternating the direction of traversal with each column, 
until the entire current array is covered.

For example, when given the input array[19, 10, 3, 7, 9, 8, 5, 2, 1, 17, 16, 14, 12, 18, 6, 13, 11, 20, 4, 15] with rowsCount = 5 and colsCount = 4, 
the desired output matrix is shown below.Note that iterating the matrix following the arrows corresponds to the order of numbers in the original array.*/

/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function (rowsCount, colsCount) {
    if (rowsCount * colsCount != this.length) return [];

    let matrix = Array.from({ length: rowsCount }, () => Array(colsCount).fill(0));
    let row = 0;
    let column = 0;

    for (let i = 0; i < this.length; i++) {
        matrix[row][column] = this[i];

        if (column % 2 === 0) {
            if (row == rowsCount - 1) {
                column++;
                continue;
            }

            row++;

        } else {
            if (row == 0) {
                column++;
                continue;
            }

            row--;
        }
    }

    return matrix;

}

let array = [19, 10, 3, 7, 9, 8, 5, 2, 1, 17, 16, 14, 12, 18, 6, 13, 11, 20, 4, 15];
let arraySnail = array.snail(5, 4);
console.log(arraySnail);

let array2 = [1, 2, 3, 4];
let arraySnail2 = array2.snail(1, 4);
console.log(arraySnail2);

let array3 = [1, 3];
let arraySnail3 = array3.snail(2, 2);
console.log(arraySnail3);

// wrong test:
let array4 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
let arraySnail4 = array4.snail(6, 3);