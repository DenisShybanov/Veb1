const persons = require('./persons');

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

console.log("concat:", arr1.concat(arr2));
console.log("spread:", [...arr1, ...arr2]);

const arr3 = arr1.slice();
arr3.push(...arr2);
console.log("push:", arr3);

const textArray = persons.map(p =>
    `${p.name} from ${p.city} born in ${new Date().getFullYear() - p.age}`
);

console.log("Text fragments:", textArray);

const olderThan20 = persons.filter(p => p.age > 20);
console.log("Older than 20:", olderThan20);