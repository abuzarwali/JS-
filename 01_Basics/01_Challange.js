const studentId = "2401255239"
let studentName = "Shoiab"
let studentCity = "Raipur" //var not use because of block scope and functional scope
studentState;
let studentName = "Nahid"
let studentCity = "Delhi"
//using let insted of var
/*
Programmer var isiliye use nahi karte kyun ki block scope ke wajah se agar new dveloper ek file ban kar var use kart tha to uske wjaha se old values bhi chnage hojaya karto thi
*/
console.log(studentId);
console.table([studentCity, studentId, studentName, studentState]);


// ==================================
// CORRECTED CODE (FOR FUTURE REVISION)
// ==================================

// const studentId = "2401255239"
// let studentName = "Shoiab"
// let studentCity = "Raipur"
// let studentState;

// // Changing values
// studentName = "Nahid"
// studentCity = "Delhi"

// // Using let instead of var

// /*
// Prefer not to use var
// because of issues in block scope and functional scope
// */

// console.log(studentId);
// console.table([studentCity, studentId, studentName, studentState]);