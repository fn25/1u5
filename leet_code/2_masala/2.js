function mostCommonWord(paragraph, banned) {
    let words = paragraph.toLowerCase().split(" ");
    let bannedWords = []
    for (let b of banned) {
        bannedWords.push(b.toLowerCase());
    }
    let dict = {};
    for (let i of words) {
        if (i === "" || bannedWords.includes(i)) continue; 
        if (dict[i]) {
            dict[i]++;
        } else {
            dict[i] = 1;
        }
    }
    let suz = "";
    let cnt = 0;
    for (let j in dict) {
        if (dict[j] > cnt) {
            cnt = dict[j];
            suz = j;
        }
    }
    return suz;
}
let matn=prompt("Suzlarni kirtng> ")
let b=prompt("Taqiqlangan suzni ham kirtng> ").split(" ")
console.log(mostCommonWord(matn,b))
alert(mostCommonWord(matn,b))