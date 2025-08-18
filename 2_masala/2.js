function problem2(arr){
    let att=[]
    let a=arr.length;
    for(let i=0; i<a; i++){
        if(i%2 !== 0){
            att.push(arr[i])
        }
    }
    return `[${att}]`;
}
let input=prompt("sonlarni probel bilan kirtng> ")
let arr=input.split(" ").map(Number)
alert(problem2(arr))