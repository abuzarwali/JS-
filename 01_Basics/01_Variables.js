const accountId = 123456
let accountEmail = "sumit@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed

accountEmail = "Nahid@gmail.com"
accountPassword = "5444"
accountCity = "Ghazipur"

/*
Prefer not to use var
because of issue in block scope and funcional scope
*/


console.log(accountId);
console.table([accountEmail, accountPassword, accountId, accountCity, accountState]);