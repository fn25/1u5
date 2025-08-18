function sortPeople(names, heights) {
    var combined = [];
    for (var i = 0; i < names.length; i++) {
        combined.push([names[i], heights[i]]);
    }
    combined.sort(function(a, b) {
        return b[1] - a[1];
    });
    var result = [];
    for (var j = 0; j < combined.length; j++) {
        result.push(combined[j][0]);
    }
return result;
}
console.log(sortPeople(["Mary","John","Emma"], [180,165,170]));
console.log(sortPeople(["Alice","Bob","Bob"], [155,185,150]));


