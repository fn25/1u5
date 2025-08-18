function evenOddIndexSums(ls){
    let evenIndexSum=0;
    let oddIndexSum=0;
    for(let i=0; i<ls.length; i++){
        if(i%2==0){
            evenIndexSum+=ls[i]


        }
        else{
            oddIndexSum+=ls[i]
        }
    }
    return `EvenIndexSum:${evenIndexSum}  OddIndexSUm:${oddIndexSum}`
}
let input=prompt("sonlarni kirtng> ")
let ls=input.split(" ").map(Number)
console.log(evenOddIndexSums(ls))