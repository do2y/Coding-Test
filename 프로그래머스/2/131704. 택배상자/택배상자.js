function solution(order) {
    let canLoadCount = 0;
    let nextBox = 1;
    const subBelt = [];

    for (const targetBox of order) {
        while (nextBox < targetBox) {
            subBelt.push(nextBox);
            nextBox++;
        }

        if (nextBox === targetBox) {
            nextBox++;
        } else if (subBelt[subBelt.length - 1] === targetBox) {
            subBelt.pop();
        } else {
            break;
        }

        canLoadCount++;
    }

    return canLoadCount;
}