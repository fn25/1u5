function problem6(ls){
    let sum=0;
    for(let i=0; i<ls.length; i++){
        sum+=ls[i]
           
        }
        return sum;
    }
    
let input=prompt("Probel bilan kirtng> ");
let ls=input.split(" ").map(Number);

alert(problem6(ls));