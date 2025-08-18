function tekshir(ls1,ls2){
    let result=[]
    for (let i of ls1){
        if (ls2.includes(i)){
            result.push(i)
        }
    }
    return result
}
let input1=prompt("1-matn elemtlari> ").split(" ")

let input2=prompt("2-matn elemetlari> ").split(" ")
let natija=tekshir(input1,input2);

alert(natija)