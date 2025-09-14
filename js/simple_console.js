const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

function add(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

function subtract(numbers) {
  return numbers.reduce((result, num) => result - num);
}

function multiply(numbers) {
  return numbers.reduce((product, num) => product * num, 1);
}

function divide(numbers) {
  return numbers.reduce((result, num) => {
    if (num === 0) throw new Error("Division by zero");
    return result / num;
  });
}

function average(numbers) {
  return add(numbers) / numbers.length;
}

function getNumbers(operation) {
  return new Promise((resolve) => {
    readline.question(`Enter numbers to ${operation} (space-separated): `, input => {
      const numbers = input.trim().split(/\s+/).map(Number);
      resolve(numbers);
    });
  });
}

async function main() {
  while (true) {
    console.log('\nOperations:');
    console.log('1. Add');
    console.log('2. Subtract');
    console.log('3. Multiply');
    console.log('4. Divide');
    console.log('5. Average');
    console.log('6. Exit');

    const choice = await new Promise(resolve => {
      readline.question('Choose operation (1-6): ', resolve);
    });

    if (choice === '6') {
      console.log('Goodbye!');
      break;
    }

    try {
      const numbers = await getNumbers(
        ['add', 'subtract', 'multiply', 'divide', 'average'][parseInt(choice) - 1]
      );

      if (numbers.some(isNaN)) throw new Error('Invalid number input');
      if (numbers.length < 2) throw new Error('Enter at least 2 numbers');

      let result;
      switch (choice) {
        case '1':
          result = add(numbers);
          break;
        case '2':
          result = subtract(numbers);
          break;
        case '3':
          result = multiply(numbers);
          break;
        case '4':
          result = divide(numbers);
          break;
        case '5':
          result = average(numbers);
          break;
        default:
          throw new Error('Invalid choice');
      }
      console.log(`Result: ${result}`);
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }
  readline.close();
}

main().catch(console.error);