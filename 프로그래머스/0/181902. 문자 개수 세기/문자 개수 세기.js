function solution(my_string) {
   
    const answer = new Array(52).fill(0);
    
    for (let i=0; i<my_string.length; i++) {
        const ascii = my_string.charCodeAt(i);
        
        if (ascii <= 90) {
            answer[ascii - 65]++;
        } else {
            answer[ascii - 97 + 26]++;
        }
    }
    
    return answer;
}