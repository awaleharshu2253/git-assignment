function add(n1, n2) {
  return n1 + n2
}

function sub(n1, n2) {
  return n1 - n2
}

function mul(n1, n2) {
  return n1 * n2
}

function div(n1, n2) {
  return n1 / n2
}

function arithmeticExe(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

arithmeticExe(add, 20, 10)
arithmeticExe(sub, 20, 10)
arithmeticExe(mul, 20, 10)
arithmeticExe(div, 20, 10)
