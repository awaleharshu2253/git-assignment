function fun1(n1, n2) {
  console.log("Inside fun1(n1,n2)")
}
fun1(10,20);
fun1(10,20,30);
fun1(10);
fun1();

function fun2(value) {
  console.log(`value - ${value} , type of value - ${typeof value}`)
}   
fun2(10);
fun2(11.22);
fun2("HARI");
fun2("Radha",20);
fun2();