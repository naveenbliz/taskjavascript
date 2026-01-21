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



[21/01, 1:11 am] naveenblizzard: // 1. Use an object to store student details
const student = {
    id: 101,
    name: "Alex Johnson",
    enrolled: true
};

// 2. Function to calculate grade
function calculateGrade(marks) {
    if (marks >= 90) return 'A';
    else if (marks >= 80) return 'B';
    else if (marks >= 70) return 'C';
    else if (marks >= 60) return 'D';
    else return 'F';
}

// Main Evaluator Function
function evaluateStudent(subject, marks) {
    console.log(`--- Evaluating ${student.name} ---`);

    // 3. Use switch case for subject selection
    let subjectName = "";
    switch (subject.toLowerCase()) {
        case 'math':
            subjectName = "Mathematics";
            break;
        case 'sci':
            subjectName = "Science";
            break;
        case 'eng':
            subjectName = "English";
            break;
        default:
            console.log("Invalid Subject Selected");
            return; // Exit function if subject is invalid
    }

    // 4. Use conditional statements for grading (inside the helper function)
    const grade = calculateGrade(marks);

    // Output in console
    console.log(`Subject: ${subjectName}`);
    console.log(`Marks: ${marks}`);
    console.log(`Grade: ${grade}`);
    
    // Simple pass/fail check
    if(grade === 'F') {
        console.log("Result: Fail. Please Retake.");
    } else {
        console.log("Result: Pass.");
    }
}

// 5. Simulate an event using a function call
// Simulating a teacher grading a Math paper
evaluateStudent('math', 85);

// Simulating a teacher grading a Science paper
evaluateStudent('sci', 45);
[21/01, 1:12 am] naveenblizzard: <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Shopping Cart Calculator</title>
</head>
<body>

    <h2>Shopping Cart System</h2>
    <p>Open the <strong>Console</strong> (F12) to see the output.</p>
    
    <button id="checkoutBtn">Calculate Total Price</button>

    <script>
        // 1. An array of product objects
        const cart = [
            { name: "Laptop", price: 1000 },
            { name: "Mouse", price: 50 },
            { name: "Keyboard", price: 100 }
        ];

        // 4. Switch case selects payment mode
        const paymentMode = "credit_card"; // Change to 'cash' or 'paypal' to test logic

        function processCheckout() {
            console.clear();
            console.log("--- Processing Cart ---");
            
            let subtotal = 0;

            // 2. A loop calculates the total price
            for (let i = 0; i < cart.length; i++) {
                console.log(`Item: ${cart[i].name} | Price: $${cart[i].price}`);
                subtotal += cart[i].price;
            }

            console.log(`Subtotal: $${subtotal}`);

            // 3. If–else applies a discount
            let discount = 0;
            if (subtotal > 1000) {
                console.log("Big Spender Alert! Applying 10% discount.");
                discount = subtotal * 0.10;
            } else {
                console.log("No discount applied.");
            }

            let discountedTotal = subtotal - discount;

            // Handling Payment Mode Fees
            let processingFee = 0;
            switch (paymentMode) {
                case 'credit_card':
                    console.log("Payment Mode: Credit Card (2% fee applied)");
                    processingFee = discountedTotal * 0.02;
                    break;
                case 'paypal':
                    console.log("Payment Mode: PayPal (3% fee applied)");
                    processingFee = discountedTotal * 0.03;
                    break;
                case 'cash':
                    console.log("Payment Mode: Cash (No fee)");
                    processingFee = 0;
                    break;
                default:
                    console.log("Unknown payment mode.");
            }

            let finalTotal = discountedTotal + processingFee;

            // 6. Output shown in console
            console.log("-----------------------");
            console.log(`Final Total to Pay: $${finalTotal.toFixed(2)}`);
        }

        // Attach event listener to button
        document.getElementById("checkoutBtn").addEventListener("click", processCheckout);

    </script>
</body>
</html>