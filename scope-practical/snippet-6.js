console.log(toNaira(5));             // line 1

function toNaira(amount) {           // function declaration
  return "₦" + amount;
}

console.log(toDollar(5));            // called above the const line

const toDollar = (amount) => "$" + amount;   // arrow function in a const
