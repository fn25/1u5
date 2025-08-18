function arrBetween(a,b,ls){
    let arr=[]
    for (let i of ls){
        if (i>a && i<b && !arr.includes(i)){
            arr.push(i)
        }
    }
    return arr;
}
let a=prompt("Boshlanish nuqta> ")
let b=prompt("Tugash nuqta> ")

let input=prompt("Probel bilan kirtng> ")
let ls=input.split(" ").map(Number)
alert(arrBetween(+a,+b,ls))