function solution(order) {
    
    let total = 0;
    for (const menu of order) {
        if (menu.includes("cafelatte")) total += 5000;
        else total += 4500;
    }
    
    return total;    
}