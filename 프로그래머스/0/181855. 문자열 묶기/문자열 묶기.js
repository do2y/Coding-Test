function solution(strArr) {
    
    const countDict = [];
    
    strArr.forEach(str => {
        const length = str.length;
        countDict[length] = (countDict[length] || 0) + 1;
    });
    
    return Math.max(...Object.values(countDict));
}