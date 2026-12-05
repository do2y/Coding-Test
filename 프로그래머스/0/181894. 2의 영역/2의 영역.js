function solution(arr) {
    const first2 = arr.indexOf(2);
    const last2 = arr.lastIndexOf(2);
    
    if (!arr.includes(2)) return [-1];
    return arr.slice(first2, last2+1);
}