/*Code for checking credentials by using readline.*/
// Lab manual experiment:-2

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const username = 'admin';
const password = '123456';
let attempts = 3;

function askCredentials() {
  if (attempts === 0) {
    console.log("Too many failed attempts. Access denied.");
    rl.close();
    return;
  }
  rl.question("Enter username: ", (Username) => {
      rl.question("Enter password: ", (Password) => {
          if (Username === username && Password === password){
              console.log(`Welcome ${Username}✅`);
          } 
          else {
            attempts--;
            console.log(`Invalid credentials❌, only ${attempts} attempts remaining.`);
            askCredentials();
          }
      });
  });
}
askCredentials();