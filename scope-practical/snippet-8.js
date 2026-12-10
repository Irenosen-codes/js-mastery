console.log(theme);                  // line 1
var theme = "dark";

if (theme === "dark") {
  var theme = "light";               // inside the if's { }, with var
}

console.log(theme);                  // last line
// why: block scope doest count for var, so console.log(theme), gets light