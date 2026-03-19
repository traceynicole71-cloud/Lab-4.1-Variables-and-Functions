//Task 1
//initialize and check for first and last name entry
function formatFullName(firstName, lastName) {
    if (firstName === "" || lastName === "" || firstName == null || lastName == null) {
        return "Invalid name input.";
    }

    //rules for capitalizing first name
    let first = firstName[0].toUpperCase() + firstName.slice(1).toUpperCase();

    //rules for capitalizing last name
    let last = lastName[0].toUpperCase() + lastName.slice(1).toUpperCase();

    //Combine name output
    let fullName = last + "," + first;

    return fullName;
}
console.log(formatFullName("Tracey", "Roberts"));

//Task 2
//initialize and check for total cost parameters
function calculateTotalCost(price, quantity, taxRate) {
    if (
        //ensure parameters are valid numbers
        typeof price !== "number" ||
        typeof quantity !== "number" ||
        typeof taxRate !== "number" ||
        !Number.isFinite(price) || !Number.isFinite(quantity) || !Number.isFinite(taxRate)

    ) {
        //return statement if invalid
        return "Invalid input.";

    }
    return totalCost = (price * quantity) * (1 + taxRate);
}
console.log(calculateTotalCost(20, 2, .07))


//Task 3
function checkEligibility(age, isEmployed) {
    if (age > 18 && isEmployed) {
        return "Eligible";
    } else if (age > 18 && !isEmployed) {
        return "Conditionally eligible";
    } else {
        return "Not eligible";
    }
    console.log(checkEligibility(14, "isEmployed)")

//Task 2
    //initialize and check for total cost parameters
    function calculateTotalCost(price, quantity, taxRate, discount = 0) {
            if (
                //ensure parameters are valid numbers
                typeof price !== "number" ||
                typeof quantity !== "number" ||
                typeof taxRate !== "number" ||
                typeof discount !== "number" ||
                !Number.isFinite(price) || !Number.isFinite(quantity) || !Number.isFinite(taxRate) || !Number.isFinite(discount)

            ) {
                //return statement if invalid
                return "Invalid input.";

            }

            let subtotal = (price * quantity) - discount;
//stops a negative number answer
            if (subtotal < 0) {
                subtotal = 0;
            }
//only if postive number
          {  return subtotal * (1 + taxRate);
        } else {
        return totalCost = (price * quantity) * (1 + taxRate);
    }
    console.log(calculateTotalCost(20, 2, .07)
