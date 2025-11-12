export function expToLevel(exp: number): number {
  if (exp < 0) return 0;
  if (exp < 300) return 0;

  // 使用二次方程式求解: 25n² + 275n - exp = 0
  // n = (-275 + sqrt(275² + 4*25*exp)) / (2*25)
  // n = (-275 + sqrt(75625 + 100*exp)) / 50

  return Math.floor((-275 + Math.sqrt(75625 + 100 * exp)) / 50);
}

/**
 * 計算某等級需要的總經驗值
 */
export function levelToExp(level: number): number {
  if (level <= 0) return 0;
  return 25 * level * level + 275 * level;
}


export function getExpProgress(exp: number): { level: number; currentExp: number; requiredExp: number } {
  const level = expToLevel(exp);
  const currentLevelTotalExp = levelToExp(level);
  const nextLevelTotalExp = levelToExp(level + 1);
  const currentExp = exp - currentLevelTotalExp;
  const requiredExp = nextLevelTotalExp - currentLevelTotalExp;

  return {
    level,
    currentExp,
    requiredExp
  };
}
