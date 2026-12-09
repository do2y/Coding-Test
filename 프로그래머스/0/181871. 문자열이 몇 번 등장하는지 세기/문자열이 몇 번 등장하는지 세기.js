function solution(myString, pat) {
    
    let answer = 0;
    const lastStart = myString.length - pat.length;
    
    for (let i=0; i<=lastStart; i++) {
        if (myString.startsWith(pat, i)) answer++;
    }
    
    return answer;
}