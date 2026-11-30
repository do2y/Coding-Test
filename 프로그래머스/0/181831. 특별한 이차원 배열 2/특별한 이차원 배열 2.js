function solution(arr) {

    let flag = true;
    
    for (let i=0; i<arr.length; i++) {
        for (let j=0; j<arr.length; j++) {
            if (arr[i][j] !== arr[j][i]) {
                flag = false;
                break;
            }
            flag = true;
        }
        if (!flag) return 0;
    }
    
    return 1;
}