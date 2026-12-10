function makeInvoice() {
  const invoiceTotal = 750;          // inside the function
  return invoiceTotal;
}

const saved = makeInvoice();         // outside, runs after

console.log(saved);
console.log(invoiceTotal);
