function solution(arr) {
    const colLength = arr.length;
    const rowLength = arr[0].length

    
    if (colLength < rowLength) {
        for (let i=0; i<rowLength - colLength; i++) {
            arr.push(Array(rowLength).fill(0));
        }
    }
    
    if (rowLength < colLength) {
        arr = arr.map(row => [...row, ...Array(colLength - row.length).fill(0)]);
    }
    
    return arr;
                       
}