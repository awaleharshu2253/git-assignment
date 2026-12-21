function arithmeticExe(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

arithmeticExe((n1, n2) => n1 + n2, 20, 10)
arithmeticExe((n1, n2) => n1 - n2, 20, 10)
arithmeticExe((n1, n2) => n1 * n2, 20, 10)
arithmeticExe((n1, n2) => n1 / n2, 20, 10)
