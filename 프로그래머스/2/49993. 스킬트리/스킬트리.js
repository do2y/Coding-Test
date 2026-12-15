function solution(skill, skill_trees) {
  
    let count = 0;
    const skillArr = skill.split("");
    
    for (const skillTree of skill_trees) {
        const includedSkill = skillTree.split("").filter(ch => skillArr.includes(ch)).join("");
        
        const skillCount = includedSkill.length;
        if (includedSkill === skill.substring(0, skillCount)) count++;
        else continue;
    }
    
    return count;
}