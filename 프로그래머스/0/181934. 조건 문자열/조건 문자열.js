function solution(ineq, eq, n, m) {
    if (n === m) return eq === "=" ? 1 : 0;
    
    return Number(ineq === "<" ? n < m : n > m);
}