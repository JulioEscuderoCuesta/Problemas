/*Write a function that checks if a given value is an instance of a given class or superclass.
For this problem, an object is considered an instance of a given class if that object has access to that class's methods.
There are no constraints on the data types that can be passed to the function. 
For example, the value or the class could be undefined.*/

/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function (obj, classFunction) {
    let objPrototype = Object.getPrototypeOf(obj) ?? null;
    while (objPrototype != null) {
        if (objPrototype === Object(classFunction).prototype)
            return true;
        objPrototype = Object.getPrototypeOf(objPrototype);
    }
    return false;
};

/**
 * checkIfInstanceOf(new Date(), Date); // true
 */


class Animal { };
class Dog extends Animal { };

console.log(checkIfInstanceOf(new Date(), Date));
console.log(checkIfInstanceOf(new Dog(), Animal));
console.log(checkIfInstanceOf(Date, Date));
console.log(checkIfInstanceOf(5, Number));
