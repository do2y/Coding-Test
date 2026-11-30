function solution(n) {
    
    const answer = new Array(n).fill(0);
    
    return answer.map((v,i) => {
        const arr = Array(n).fill(0);
        arr[i] = 1;
        
        return arr;
    });
                   
}