export interface Person {
    name: string;
    age: number;
    isActive: boolean;
}

let wilson: Person = {
    name: 'Wilson',
    age: 33,
    isActive: true,
}

let melissa: Person = {
    name: 'Melissa',
    age: 30,
    isActive: true,
}

let juan: Person = {
    name: 'Juan',
    age: 42,
    isActive: false,
}

let people: Person[] = [wilson, melissa, juan];

for( let i = 0; i < people.length; i++ ){
    let person = people[i];
    console.log(person.name + ' ' + person.age );
}