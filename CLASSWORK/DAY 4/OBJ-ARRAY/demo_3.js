function Person(name = "",age = 0)
{
    this.name=name
    this.age=age
}
const p1=new Person()
console.log(p1)

const p2 = new Person("HARI",21)
console.log(p2)

const p3 = new Person("RADHA",22)
p3.mobile="9876543210"
console.log(p3)

const p4 = new Person("VISHAKASAKHI", 22)
p4.city = "BARSANA"
console.log(p4)