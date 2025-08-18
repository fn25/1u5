function problem1(ls){
    return ls[0];
}
let input=prompt("Sonlarni probel bilan kiritng> ")
let ls=input.split(" ").map(Number)
alert(problem1(ls));