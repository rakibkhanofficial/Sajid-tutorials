

function SajidsCgpa(firstsemester, secondsemester, thirdsemester) {
    var totalCgpa = (firstsemester + secondsemester + thirdsemester) / 3;
    return totalCgpa;
}

var firstsemester = 3.5;
var secondsemester = 3.8;
var thirdsemester = 3.9;

var cgpa = SajidsCgpa(firstsemester, secondsemester, thirdsemester);
console.log("Sajid's CGPA is: " + cgpa.toFixed(2));



// Arrow function

const SajidsCgpaArrow = (firstsemester, secondsemester, thirdsemester) => {
    var totalCgpa = (firstsemester + secondsemester + thirdsemester) / 3;
    return totalCgpa;
};

var cgpaArrow = SajidsCgpaArrow(firstsemester, secondsemester, thirdsemester);
console.log("Sajid's CGPA (Arrow Function) is: " + cgpaArrow.toFixed(2));





// const calculateArea = (radius) => {
//     return Math.PI * radius * radius;
// };

// const area = calculateArea(5);
// console.log("Area of the circle: " + area.toFixed(2));