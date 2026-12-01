function solution(arr) {
    arr.sort((a,b) => a - b);
    
    let a = arr[0];
    
    for (let i=1; i<arr.length; i++) {
        const b = arr[i];
        
        for (let j=1; j<=b; j++) {
            if (a * j % b === 0) {
                a *= j;
                break;
            }
        }
    }
    
    return a;
}