function solution(arr, flag) {
    
    const X = [];
    
    flag.forEach((f, i) => {
        const value = arr[i];
        
        if (f) {
            for (let i=0; i<value*2; i++) {
                X.push(value);
            }
        }
        else {
            for (let i=0; i<value; i++) {
                X.pop();
            }
        }
    });
    
    return X;
}