/*Task1 */

const name = "beppam";
let age = 25;
let isstudent = true;

console.log(name);
console.log(age);
console.log(isstudent);

/*Task2 */

let marks = 80
if (marks >= 90)
    console.log("Grade A")
else if (marks >=75)
    console.log("Grade B")
else if(marks >=60)
    console.log("Grade C")
else
    console.log("Fail")

/*Task 3*/

let day = 4;

switch (day){
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Please enter numbers between 1 to 7")
}