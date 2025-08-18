function problem5(ls,a){
    let k;
    for(let i=0; i<ls.length; i++){
        if (ls[i] == a){
            return i;
           
        }
    }
    return -1;
}
let input=prompt("Probel bilan kirtng> ");
let ls=input.split(" ");
let a=prompt("QIDIRILGAN son>");
alert(problem5(ls,Number(a)));