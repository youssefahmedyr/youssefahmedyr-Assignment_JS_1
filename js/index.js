// 1- Write a program that allow to user enter number then printit

// var num = window.prompt("Write Number To Print It");

// document.write(`<h1> ${num} </h1>`);

/*--------------------------------------------------*/
// 2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no

// var num = window.prompt("Write Number Can Divide By 3");

// if ( num % 3 == 0 ) {
//     document.write(`<h1>Yes</h1>`);
// }
// else {
//     document.write(`<h1>No</h1`);
// }

/*--------------------------------------------------*/
// 3- Write a program that allows the user to insert 2 integers then print the max
// 17- Write a program to find maximum between two numbers

// var num1 = window.prompt("Write Number One");

// var num2 = window.prompt("Write Number Two");


// if (num1 > num2) {
//     document.write(`Thie is max ${num1}`);
// }
// else {
//     document.write(`Thie is max ${num2}`);
// }

/*--------------------------------------------------*/
// 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.
// 16- Write a program to check whether an alphabet is vowel or consonant

// var num = window.prompt("Write The Number");

// if (num < 0) {
//     document.write(`Thie is (${num}) Negative `);
// }
// else {
//     document.write(`Thie is (${num}) Positive `);
// }

/*--------------------------------------------------*/
// 5- Write a program that take 3 integers from user then print the max element and the min element.

// var num1 = +window.prompt("Write Number One");
// var num2 = +window.prompt("Write Number Two");
// var num3 = +window.prompt("Write Number Three");

// var max, min;

// switch (true) {
//     case (num1 >= num2 && num1 >= num3):
//         max = num1;
//         break;
//     case (num2 >= num1 && num2 >= num3):
//         max = num2;
//         break;
//     case (num3 >= num1 && num3 >= num2):
//         max = num3;
//         break;
// }

// switch (true) {
//     case (num1 <= num2 && num1 <= num3):
//         min = num1;
//         break;
//     case (num2 <= num1 && num2 <= num3):
//         min = num2;
//         break;
//     case (num3 <= num1 && num3 <= num2):
//         min = num3;
//         break;
// }

// document.write(`The maximum number is ${max} <br>`);
// document.write(`The minimum number is ${min}`);


/*--------------------------------------------------*/
// 6- Write a program that allows the user to insert integer number then check If a number is oven or odd
// 18- Write a program to check whether a number is even or odd

// var num = window.prompt("Write Number One");

// if (num % 2 == 0) {
//     document.write(`This Is The Even Number ${num}`)
// }
// else {
//     document.write(`This Is The Odd Number ${num}`)
// }

/*--------------------------------------------------*/
// 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

// var character = window.prompt("Write Character");

// if (character == "a" || character == "e" || character == "i" || character == "o" || character == "u" )  {
//     document.write(`This Is The Vowel Character`);
// }
// else {
//     document.write(`This Is The Consonant Character`);
// }

/*--------------------------------------------------*/
// 9- Write aprogram that allows user to insert integer then print all numbers between 1 to that’s number

// var num = +window.prompt("Write a Number");

// for (var i = 1; i <= num; i++) {
//     document.write(i);
//     if (i < num) {
//         document.write(", ");
//     }
// }

/*--------------------------------------------------*/
// 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.

// var num = window.prompt("Write Number");

// document.write(`${num} ${num * 2} ${num * 3} ${num * 4} ${num * 5} ${num * 6} ${num * 7} ${num * 8} ${num * 9} ${num * 10} ${num * 11} ${num * 12}`)

/*--------------------------------------------------*/
// 11- Write aprogram that allows to user to insert number then print all evennumbers between 1 to this number

// var num = window.prompt("Write Number");

// for (var i = 2; i <= num; i += 2) {
//     document.write(`${i} `)
// }

/*--------------------------------------------------*/
// 12- Write aprogram that take two integers then print the power

// var num1 = window.prompt("Write Number One");

// var num2 = window.prompt("Write Number Two");

// document.write(`${num1 ** num2}`);

/*--------------------------------------------------*/
// 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

// var sub1 = +window.prompt("Write Your 1 Subject");

// var sub2 = +window.prompt("Write Your 2 Subject");

// var sub3 = +window.prompt("Write Your 3 Subject");

// var sub4 = +window.prompt("Write Your 4 Subject");

// var sub5 = +window.prompt("Write Your 5 Subject");

// var total = sub1 + sub2 + sub3 + sub4 + sub5;
// var average = total / 5;
// var percentage = (average / total) * 100;

// document.write(`The Total Marks : ${total}`);
// document.write(`The Average Marks : ${average}`);
// document.write(`The Percentage Marks : ${percentage}`);

/*--------------------------------------------------*/
// 13-Write a program to input month number and print number of days in that month.
// 15- Write a program to print total number of days in month

// var month = +window.prompt("ًWrite Month Number");

// var days

// switch (month) {
//     case 1:
//         days= 31;
//         break;
//     case 3:
//         days= 31;
//         break;
//     case 5:
//         days= 31;
//         break;
//     case 7:
//         days= 31;
//         break;
//     case 8:
//         days= 31;
//         break;
//     case 10:
//         days= 31;
//         break;
//     case 12:
//         days= 31;
//         break;
//     case 4:
//         days= 30;
//         break;
//     case 6:
//         days= 30;
//         break;
//     case 9:
//         days= 30;
//         break;
//     case 11:
//         days= 30;
//         break;
//     case 2:
//         days= 28;
//         break;
//     default: 
//         days= "Invalid Number";
//         break;
//     }
// document.write(`Number of Days ${days}`);

/*--------------------------------------------------*/
// 14- Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer, Find percentage and grade

// var sub1 = +window.prompt("Write Physics Mark");
// var sub2 = +window.prompt("Write Chemistry Mark");
// var sub3 = +window.prompt("Write Biology Mark");
// var sub4 = +window.prompt("Write Mathematics Mark");
// var sub5 = +window.prompt("Write Computer Mark");

// var total = sub1 + sub2 + sub3 + sub4 + sub5;
// var percentage = (500 / total) * 100; 

// var grade;
// if (percentage >= 90) {
//     grade = "A";
// } 
// else if (percentage >= 80) {
//     grade = "B";
// } 
// else if (percentage >= 70) {
//     grade = "C";
// } 
// else if (percentage >= 60) {
//     grade = "D";
// } 
// else if (percentage >= 40) {
//     grade = "E";
// } 
// else {
//     grade = "F";
// }

// document.write(`Total Marks: ${total} `);
// document.write(`Percentage: ${percentage.toFixed(2)}% `);
// document.write(`Grade: ${grade}`);

/*--------------------------------------------------*/
// 19- Write a program to check whether a number is positive or negative or zero
// var num = +window.prompt("Write a Number");

// switch (true) {
//     case (num > 0):
//         document.write("This Number Is Positive");
//         break;
//     case (num < 0):
//         document.write("This Number Is Negative");
//         break;
//     case (num === 0):
//         document.write("This Number Is Zero");
//         break;
//     default:
//         document.write("Invalid Number");
// }

/*--------------------------------------------------*/
// 20- Write a program to create Simple Calculator

// var num1 = +window.prompt("Enter first number");
// var operator = window.prompt("Enter operator (+, -, *, /)");
// var num2 = +window.prompt("Enter second number");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         break;
//     case "-":
//         result = num1 - num2;
//         break;
//     case "*":
//         result = num1 * num2;
//         break;
//     case "/":
//         result = num1 / num2;
//         break;
//     default:
//         result = "Invalid operator!";
// }

// document.write(`Result: ${result}`);
