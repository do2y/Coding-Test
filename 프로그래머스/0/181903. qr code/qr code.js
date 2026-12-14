function solution(q, r, code) {
    
    let answer = "";
    
    [...code].forEach((ch,idx) => {
        if (idx % q == r) answer += ch;
    });
    
    return answer;
}