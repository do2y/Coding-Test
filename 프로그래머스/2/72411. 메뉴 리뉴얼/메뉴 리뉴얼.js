function solution(orders, course) {
    
    //원하는 길이의 모든 조합 구하자
    function getCombinations(str, size) {
        const result = [];

        function dfs(start, selected) {
            if (selected.length === size) {
                result.push(selected);
                return;
            }

            for (let i = start; i < str.length; i++) {
                dfs(i + 1, selected + str[i]);
            }
        }

        dfs(0, "");
        return result;
    }
    
    
    const renewalCourse = [];
    const sortedOrders = orders.map(order => [...order].sort().join(""));
    
    for (const count of course) {
        
        const courseMap = new Map();
        
        for (const order of sortedOrders) {
            if (order.length < count) continue;

            const combinationsArr = getCombinations(order, count);

            for (const combination of combinationsArr) {
                courseMap.set(combination, (courseMap.get(combination) || 0) + 1);
            }
        }
        
        const maxCount = Math.max(...courseMap.values());
        const filteredCourseMap = [...courseMap]
            .filter(([k, v]) => v >= 2 && v === maxCount)
            .map(([k]) => k);

        renewalCourse.push(...filteredCourseMap);
    }
  
    return renewalCourse.sort();
}