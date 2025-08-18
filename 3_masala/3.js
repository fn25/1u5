function incrementItems(ls){
    let b=ls.length;

    for(let i=0; i<b; i++){
       ls[i]+=1
}
 return ls;
}
let input=prompt("Sonlarni probel bilan kiritng> ")
let ls=input.split(" ").map(Number);

alert(incrementItems(ls));