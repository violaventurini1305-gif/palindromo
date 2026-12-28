function isPalindroma(str) {
  let pulita = str.replace(/\W/g, "").toLowerCase();
  let invertita = pulita.split("").reverse().join("");

  return pulita === invertita;
}

console.log(isPalindroma("i topi non avevano nipoti"));
console.log(isPalindroma("Anna"));
console.log(isPalindroma("ciao a tutti"));
