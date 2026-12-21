

const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

// 1. Display all student records
console.log("1. All Student Records:");
console.log(students);


// 2. Display name, email and course using map()
console.log("2. Student Details:");

const details = students.map(student => ({
    name: student.name,
    email: student.email,
    course: student.course
}));

console.log(details);


// 3. Display MERN Stack students using filter()
console.log("3. MERN Stack Students:");

const mernStudents = students.filter(
    student => student.course === "MERN Stack"
);

console.log(mernStudents);


// 4. Display students scoring more than 75 marks
console.log("4. Students Scoring More Than 75:");

const toppers = students.filter(
    student => student.marks > 75
);

console.log(toppers);


// 5. Find student whose ID is 3 using find()
console.log("5. Student With ID 3:");

const student = students.find(
    student => student.id === 3
);

console.log(student);


// 6. Sort students by marks in descending order
console.log("6. Students Sorted By Marks:");

const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log(sortedStudents);


// 7. Display student names in uppercase using map()
console.log("7. Student Names In Uppercase:");

const upperNames = students.map(
    student => student.name.toUpperCase()
);

console.log(upperNames);
