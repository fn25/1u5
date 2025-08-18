function arrayValuesTypes(ls){
    let arr=[]
    for(let el of ls){
        arr.push(typeof el)
    }
    return arr
}
let input=prompt("elemetlarni kirtng> Namuna: 12 abc [1,2] {\"a\":22} > ")
let ls=input.split(" ").map(el =>{
    try{
        return JSON.parse(el)
    }catch{
        return el;
    }
}
)
alert(arrayValuesTypes(ls))