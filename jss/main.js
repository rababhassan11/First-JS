// var x = Number((window.prompt("Enter Number")));
// console.log(x);

// =============================================

// var x = Number((window.prompt("Enter Number")));
// if(x%4==0 && x%3==0){
//     console.log("Yes");
// }
// else{
//     console.log("No");
// }

// =================================================

// var x = Number((window.prompt("Enter Number")));
// var y = Number((window.prompt("Enter Number")));
// if (x>y){
//     console.log(x);

// }
// else{
//     console.log(y);
// }

// ===================================================

// var x = Number((window.prompt("Enter Number")));

// if(x<0){
//     console.log("negative");

// }
// else{
//     console.log("positive");

// }

// ====================================================

// var x = Number((window.prompt("Enter Number")));
// var y = Number((window.prompt("Enter Number")));
// var z = Number((window.prompt("Enter Number")));
// if (x > y && y > z) {
//     console.log("max element=" + x);
//     console.log("min element=" + z);

// }
// else if (x > z && z > y) {
//     console.log("max element=" + x);
//     console.log("min element=" + y);
// }

// else if (y > x && x > z) {
//     console.log("max element=" + y);
//     console.log("min element=" + z);
// }

// else if (y > z && z > x) {
//     console.log("max element=" + y);
//     console.log("min element=" + x);
// }

// else if (z > x && x > y) {
//     console.log("max element=" + z);
//     console.log("min element=" + y);
// }

// else {
//     console.log("max element=" + z);
//     console.log("min element=" + x);
// }

// another solution ===> مختصر

// var x = Number((window.prompt("Enter Number")));
// var y = Number((window.prompt("Enter Number")));
// var z = Number((window.prompt("Enter Number")));

// if(x>y && x>z){
//     console.log("max element=" + x);
// }
// else if(y>x && y> z){
//     console.log("max element=" + y);
// }
// else{
//     console.log("max element=" + z);
// }

// if(x<y && y<z){
//     console.log("min element=" + x);
// }
// else if(y>x && x<z){
//     console.log("min element=" + y);
// }
// else{
//     console.log("min element=" + z);
// }


// =======================================================

// var x = Number((window.prompt("Enter Number")));
// if(x%2==0){
//     console.log("even");

// }
// else{
//     console.log("odd");

// }

// ====================================================

// var char = String(window.prompt("enter char"))
// switch (char) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("vowel")
//         break;
//     default :
//     console.log("constant");
//     break;
// }

// =========================================================

// var x = Number((window.prompt("Enter Number")));
// for(var i =1; i<= x ; i++){
//     console.log(i);

// }

// ============================================================

// var x = Number((window.prompt("Enter Number")));
// for(var i =1; i<= 12 ; i++){
//     console.log(i*x)
// }

// ==============================================================

// var x = Number((window.prompt("Enter Number")));
// for(var i= 1;i<= x ; i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// =========================================================

// var x = Number((window.prompt("Enter Number")));
// var y = Number((window.prompt("Enter Number")));
// console.log(x**y)

// ============================================================

// var a = Number((window.prompt("Enter Number")));
// var b = Number((window.prompt("Enter Number")));
// var c = Number((window.prompt("Enter Number")));
// var d = Number((window.prompt("Enter Number")));
// var e = Number((window.prompt("Enter Number")));

// var total = a+b+c+d+e

// var average = total/5


// console.log("Total marks ="+total);

// console.log("Average Marks="+ average);

// console.log("percentage="+ ((total/500)*100)+ "%");

// =============================================================

// var month = Number((window.prompt("Enter month")));

// var days;
// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         days = 31;
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         days = 30
//         break;

//     case 2:
//         days = 28
//         break;

//     default:
//         days = "not a month number"
//         break;
// }

// console.log("days in month:"+ days);


// ======================================================

// var physics = Number((window.prompt("Enter physics mark")));
// var chemistery = Number((window.prompt("Enter chemister mark")));
// var biology = Number((window.prompt("Enter  biology mark")));
// var math = Number((window.prompt("Enter math mark")));
// var comuter = Number((window.prompt("Enter  comuter mark")));

// var total = physics + chemistery + biology + math + comuter
// var percentage = (total / 500) * 100
// var Grade;
// // console.log(percentage);

// if (percentage >= 90) {
//     Grade = "A"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);

// }
// else if (percentage >= 80) {
//     Grade = "B"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);

// }
// else if (percentage >= 70) {
//     Grade = "c"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);

// }
// else if (percentage >= 60) {
//     Grade = "D"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);

// }
// else if (percentage >= 40) {
//     Grade = "E"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);

// }
// else {
//     Grade = "F"
//     console.log("Percentage=" + percentage + "%:Grade" + Grade);
// }

// =================================================================

// var month = Number((window.prompt("Enter month")));

// var days;
// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         days = 31;
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         days = 30
//         break;

//     case 2:
//         days = 28
//         break;

//     default:
//         days = "not a month number"
//         break;
// }

// console.log("days in month:"+ days);

// ===================================================

// var char = String(window.prompt("enter char"))
// switch (char) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//         console.log("vowel")
//         break;
//     default :
//     console.log("constant");
//     break;
// }

// ==================================================

// var x = Number((window.prompt("Enter Number")));
// var y = Number((window.prompt("Enter Number")));

// switch (true) {
//     case x>y:
//         console.log("max number is:"+x);

//         break;

//     default:
//         console.log("max number is:"+y);
//         break;
// }

// ========================================================

// var x = Number((window.prompt("Enter Number")));
// switch (true) {
//     case x%2==0:
//         console.log("even");
//         break;

//     default:
//         console.log("odd");
//         break;
// }

// ======================================================

// var x = Number((window.prompt("Enter Number")));

// switch (true) {
//     case x > 0:
//         console.log("positive");
//         break;

//     case x < 0:
//         console.log("negative");
//         break;

//     default:
//         console.log("Zero");
//         break;
// }

// ===============================================================

// var x = Number((window.prompt("Enter Number")));
// var operator = window.prompt("enter operator");
// var y = Number((window.prompt("Enter Number")));
// var result;
// switch (operator) {
//     case "+":
//         result = x + y
//         break;

//     case "-":
//         result = x - y
//         break;

//     case "*":
//         result = x * y
//         break;

//     case "/":
//         if (y != 0) {
//             result = x / y
//         }
//         else {
//             result = "Error! Division by zero.";
//         }
//         break;

//     default:
//         result = "Invalid operator!";
//         break;
// }

// console.log("Result: " + result);

