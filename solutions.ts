// Problem 1

const filterEvenNumbers = (numbers: number[]): number[] => {
  const evenNumberArray: number[] = [];
  for (let x in numbers) {
    if (numbers[x] % 2 == 0) {
      evenNumberArray.push(numbers[x]);
    }
  }
  return evenNumberArray;
};

// Problem 2

const reverseString = (input: string): string => {
  let reversedString: string = "";
  for (let x = input.length - 1; x >= 0; x--) {
    reversedString += input[x];
  }
  return reversedString;
};

// Problem 3

// StringOrNumber type
type StringOrNumber = string | number;

// checkType function
const checkType = (input: StringOrNumber): string => {
  if (typeof input == "string") {
    return "String";
  } else {
    return "Number";
  }
};

// Problem 4
const getProperty = <T, X extends keyof T>(obj: T, key: X): T[X] => {
  const value = obj[key];
  return value;
};

// Problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

// read book
interface ReadBook {
  title: string;
  author: string;
  publishedYear: number;
  isRead: boolean;
}

const toggleReadStatus = (book: Book): ReadBook => {
  const finishedRead: ReadBook = {
    ...book,
    isRead: true,
  };

  return finishedRead;
};

// Problem 6

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Problem 7
const getIntersection = (numOne: number[], numTwo: number[]): number[] => {
  const commonArray: number[] = [];
  for (let i in numOne) {
    for (let j in numTwo) {
      if (numOne[i] == numTwo[j]) {
        commonArray.push(numOne[i]);
      }
    }
  }
  return commonArray;
};

