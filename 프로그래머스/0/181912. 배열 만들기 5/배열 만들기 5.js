function solution(intStrs, k, s, l) {
    const transformedArr = intStrs.map(str => {
        str = str.slice(s, s+l);
        return Number(str);
    });
    
    return transformedArr.filter(v => v > k);
}