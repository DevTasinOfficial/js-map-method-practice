let numbers = [1, 2, 3, 4, 5];

let squars = numbers.map(squar);
let cubes = numbers.map(cube);
console.log(cubes);

function squar(element){
    return Math.pow(element, 2);
}

function cube(element){
    return Math.pow(element, 3)
}

const students = ['tasin', 'atike', 'rashed', 'jishan'];

const studentsUpper = students.map(upperCase);
const studentsLower = students.map(lowerCase);
const studentsCapital = students.map(capitalize);

console.log(studentsUpper);
console.log(studentsLower);
console.log(studentsCapital);

function upperCase(element){
    return element.toUpperCase();
}

function lowerCase(element){
    return element.toLowerCase();
}

function capitalize(element){
    return element.charAt(0).toUpperCase() + element.slice(1);
}

const dates = ['2019-1-10', '2020-2-20', '2021-3-25', '2022-4-30'];
const formattedDates = dates.map(formatDates);
console.log(formattedDates);

function formatDates(element){
    const parts = element.split('-');
    return`${parts[1]}/${parts[2]}/${parts[0]}`;
}