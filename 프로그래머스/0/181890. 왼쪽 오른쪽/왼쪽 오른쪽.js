function solution(str_list) {
    const idx = str_list.findIndex(v => v === "l" || v === "r");

    if (idx === -1) return [];

    return str_list[idx] === "l"
        ? str_list.slice(0, idx)
        : str_list.slice(idx + 1);
}