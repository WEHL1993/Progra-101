
import { addTwoNumbers, subtractTwoNumbers, timesTwoNumbers, divideTwoNumbers,} from '../helpers/math-helpers';

//let firstName: string = 'Juan';
//great( firstName );

let num1: number = 10;
let num2: number = 20;



let total1: number = addTwoNumbers(num1, num2);
let total2: number = subtractTwoNumbers(num1, num2);
let total3: number = timesTwoNumbers(num1, num2);
let total4: number = divideTwoNumbers(num1, num2);

console.log('add: ', total1);
console.log('subtract: ', total2);
console.log('multiply: ', total3);
console.log('divide: ', total4);
