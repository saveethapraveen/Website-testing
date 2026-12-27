//const getResult = (passed) => {
 // if (passed === true) {
  //  return "PASS";
//  }
//  return "FAIL";
//};

//const testName = "Valid login";
//console.log(`${testName}: ${getResult(true)}`);


const isValidPassword = (password) => {
  // Hint: password.length gives the number of characters
  if (password.length >= 8) {
    return true;
  }
  return false;
};
console.log(isValidPassword("abc"));       // should print false
console.log(isValidPassword("12345678"));  // should print true
console.log(isValidPassword("welcome01")); // should print true
