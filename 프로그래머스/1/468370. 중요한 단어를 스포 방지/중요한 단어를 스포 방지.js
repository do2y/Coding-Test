function solution(message, spoiler_ranges) {
    
    const words = [];

    for (let idx=0; idx<message.length; idx++) {
        let end = idx;

        while (end < message.length && message[end] !== " ") {
            end++;
        }

        const word = message.substring(idx, end);
        words.push({ word, start: idx, end: end - 1 });

        idx = end;
    }
    
    const ignoredWords = new Set();
    const spoilerWords = new Set();
    
    for (const { word, start, end } of words) {
        let isSpoiler = false;

        for (const [left, right] of spoiler_ranges) {
            if (start <= right && end >= left) {
                isSpoiler = true;
                break;
            }
        }

        if (isSpoiler) {
            spoilerWords.add(word);
        } else {
            ignoredWords.add(word);
        }
    }   
    
    let answer = 0;
    for (const word of spoilerWords) {
        if (!ignoredWords.has(word)) answer++;
    }
    
    return answer;
}