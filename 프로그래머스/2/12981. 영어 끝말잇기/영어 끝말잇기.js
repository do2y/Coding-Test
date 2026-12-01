function solution(n, words) {
    
    const set = new Set();
    
    for (let i=0; i<words.length; i++) {
        const word = words[i];
        const prevWord = words[i-1];
        
        if (i === 0) {
            set.add(word);
            continue;
        }
        
        if (!set.has(word) && prevWord[prevWord.length - 1] === word[0]) {
            set.add(word);  
        }
        
        else {
            const num = i % n + 1;
            const round = Math.floor(i / n) + 1;
            
            return [num, round];
        }
    }
    
    return [0, 0];
}