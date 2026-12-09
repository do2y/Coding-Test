function solution(order) {

    let canLoadCount = 0;  
    const belt = Array.from({length: order.length}, (_, i) => order.length - i);
    const subBelt = [];

    for (let i = 0; i < order.length; i++) {
        const targetBox = order[i];
        let front = belt[belt.length - 1];   
   
        if (front === targetBox) {
            belt.pop();
            canLoadCount++;
        } 
        else if (front < targetBox) {
            while (front !== targetBox) {
                subBelt.push(belt.pop());
                front = belt[belt.length - 1];
            }
            
            belt.pop();
            canLoadCount++;
            
        } 
        else if (subBelt[subBelt.length - 1] === targetBox) {
            subBelt.pop();
            canLoadCount++;  
        } else {
            break;
        }
    }

    return canLoadCount;
}