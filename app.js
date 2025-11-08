import { add, subtract } from './math.js';
import chalk from 'chalk';

console.log(chalk.green('Math Module Test:'));
const sum = add(5, 3);
const diff = subtract(5, 3);
console.log(chalk.blue(`Sum: ${sum}`)); // 8
console.log(chalk.red(`Difference: ${diff}`)); // 2
// todo create new function


