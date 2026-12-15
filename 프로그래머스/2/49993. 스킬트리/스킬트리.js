function solution(skill, skill_trees) {
    let count = 0;

    for (const skillTree of skill_trees) {
        const includedSkill = skillTree
            .split("")
            .filter(ch => skill.includes(ch))
            .join("");

        if (skill.startsWith(includedSkill)) count++;
    }

    return count;
}