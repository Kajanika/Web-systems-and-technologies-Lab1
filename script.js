

//Creating the array
const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits);

// Print first item
console.log("First fruit:", fruits[0]);

// Print last item
console.log("Last fruit:", fruits[fruits.length - 1]);

// Add a new fruit at the end
fruits.push("Pineapple");
console.log("After adding:", fruits);

// Remove the second fruit (Banana)
fruits.splice(1, 1);
console.log("After removing second fruit:", fruits);

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// Find the length of the array
console.log("Array length:", fruits.length); 
console.log(fruits);

fruits.forEach((fruit) => {
  console.log(fruit);
});

const numbers = [2, 5, 8, 10, 12];

// .map() → double each number
const doubled = numbers.map(n => n * 2);
console.log("Doubled:", doubled);

// .filter() → numbers > 6
const greaterThanSix = numbers.filter(n => n > 6);
console.log("Filtered (>6):", greaterThanSix);

// .reduce() → sum of all numbers
const total = numbers.reduce((sum, n) => sum + n, 0);
console.log("Total sum:", total);  





// Check if 8 exists
console.log("Includes 8:", numbers.includes(8));

// Find index of 10
console.log("Index of 10:", numbers.indexOf(10));

// Sort ascending
const sorted = [...numbers].sort((a, b) => a - b);
console.log("Sorted:", sorted);  


const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"]
};

// Print name and faculty
console.log("Name:", student.name);
console.log("Faculty:", student.faculty);

// Add new property
student.year = 2025;

// Update age
student.age = 22;

// Print subjects in a loop
student.subjects.forEach(sub => console.log(sub));


const students = [
  { name: "Kavindu", age: 21, faculty: "Computing" },
  { name: "Nimesha", age: 22, faculty: "Engineering" },
  { name: "Dinuka", age: 23, faculty: "Business" }
];

// Print all names
students.forEach(s => console.log(s.name));

// Filter students older than 21
const older = students.filter(s => s.age > 21);
console.log("Older than 21:", older);

// Create array of faculty names
const faculties = students.map(s => s.faculty);
console.log("Faculties:", faculties);


const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    { name: "Kavindu", age: 21 },
    { name: "Nimesha", age: 22 },
    { name: "Dinuka", age: 23 }
  ]
};

// Print teacher’s name
console.log("Teacher:", classroom.teacher);

// Add new student
classroom.students.push({ name: "Anjana", age: 20 });

// Print all student names
classroom.students.forEach(s => console.log(s.name));



const products = [
  { name: "Keyboard", price: 2500, qty: 2 },
  { name: "Mouse", price: 1500, qty: 3 },
  { name: "Monitor", price: 22000, qty: 1 }
];

// Calculate total value
const totalValue = products.reduce((sum, p) => sum + (p.price * p.qty), 0);

console.log("Total value of products:", totalValue);