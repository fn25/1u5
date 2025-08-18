function check(ls,a){
    for(let i of ls){
        if(i===a){
            return true
        }
    }
    return false
}
let input=prompt("List elementlari> ")
let ls=input.split(" ").map(Number)
let a=prompt("sonni kirtng> ")
alert(check(ls,+a))