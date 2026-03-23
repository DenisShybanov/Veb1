const persons = [
    { name: 'John', age: 23, city: 'Boston' },
    { name: 'Anna', age: 19, city: 'Chicago' },
    { name: 'Mike', age: 30, city: 'Seattle' },
    { name: 'Sara', age: 25, city: 'Denver' },
    { name: 'Tom', age: 18, city: 'Miami' }
];

persons.groupName = 'A';
persons.teacher = 'Joan Doe';
persons.year = '2023';

console.log("=== for ===");
for (let i = 0; i < persons.length; i++) {
    console.log(persons[i]);
}

console.log("=== for...of ===");
for (let person of persons) {
    console.log(person);
}

console.log("=== for...in (включає властивості масиву) ===");
for (let key in persons) {
    console.log(key, persons[key]);
}

Object.defineProperty(persons[0], 'birthYear', {
    get() {
        return new Date().getFullYear() - this.age;
    }
});

console.log("Birth year of first person:", persons[0].birthYear);

const { name, city } = persons[0];
console.log("Destructured:", name, city);

const [firstPerson] = persons;
console.log("First person:", firstPerson);

module.exports = persons;