const s1 = {
    studentid: 101,
    fullname: "vikas sanajay jadhav",
    email: "vikas@dktegmail.com",
    course: "cse",
    marks: [10,20,30,40,50,60,70,80,90,100]
};

console.log(s1);

const jsonstring = JSON.stringify(s1);

console.log(jsonstring);
console.log(typeof jsonstring);

const s2 = JSON.parse(jsonstring);

console.log(s2);
console.log(typeof s2);

const fullname = ["vikas", "vijay", "vaishnavi", "vishwas"];

console.log(fullname);

fullname.push("sanjay");
console.log(fullname);

fullname.pop();
console.log(fullname);

function totalnumber() {
    return fullname.length;
}

console.log(totalnumber());
console.log(fullname[fullname.length - 1]);

let marks = [35,67,82,49,90,58];

const passed = marks.filter(mark => mark >= 50);

console.log(passed);
const percentage = marks.map(mark => mark + "%");

console.log(percentage);
const result = marks.some(mark => mark > 85);

console.log(result);