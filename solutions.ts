// Problem solving : 1

function filterEvenNumbers(arr: number[]): number[] {
   const evenNumber = arr.filter(num => num % 2 === 0)
   return evenNumber
}

const input = [1, 2, 3, 4, 5, 6]
console.log(filterEvenNumbers(input))


// problem solving : 2

function reverseString(text: string) {
   const reversText = text.split('').reverse().join('')
   return reversText
}

const inputRevers = reverseString('typescript')
console.log(inputRevers)

// problem solving 3:

type StringOrNumber = string | number

function checkType(type: StringOrNumber) {
   if (typeof type === 'string') {
      return "String";
   }
   else if (typeof type === 'number') {
      return "Number"
   }
}


console.log(checkType(4))


// problem solving: 4


function getProperty<T, k extends keyof T>(userData: T, key: k) {
   return userData[key]
}

const user = { id: 1, name: 'John Doe', age: 21 }
const userName = getProperty(user, 'name')
console.log(userName)


// problem solving: 5
interface Book {
   title: string;
   author: string;
   publishedYear: number
}

const toggleReadStatus = (book: Book) => {
   return {
      ...book,
      isRead: true
   }
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
console.log(toggleReadStatus(myBook));


// problem solving : 6

class Person {
   name: string;
   age: number;

   constructor(name: string, age: number) {
      this.name = name;
      this.age = age;
   }
}

class Student extends Person{

   grade:string;

   constructor(name:string,age:number,grade:string){
      super(name, age)
      this.grade = grade;
   }

   getDetails():string{
      return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
   }
}

const student = new Student("Alice", 20, "A");
student.getDetails();
console.log(student.getDetails())


// problem solving: 7

function getIntersection(arr1:number[], arr2:number[]){
   return arr1.filter(num=>arr2.includes(num))
}
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]))
