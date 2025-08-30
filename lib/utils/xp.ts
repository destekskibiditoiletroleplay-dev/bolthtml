import { LEVEL_THRESHOLDS, XP_REWARDS } from '../constants'

export function calculateLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      return i + 1
    }
  }
  return 1
}

export function getXpForNextLevel(currentXp: number): number {
  const currentLevel = calculateLevel(currentXp)
  const nextLevelThreshold = LEVEL_THRESHOLDS[currentLevel] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  return nextLevelThreshold - currentXp
}

export function getLevelProgress(currentXp: number): number {
  const currentLevel = calculateLevel(currentXp)
  const currentThreshold = LEVEL_THRESHOLDS[currentLevel - 1] || 0
  const nextThreshold = LEVEL_THRESHOLDS[currentLevel] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  
  return ((currentXp - currentThreshold) / (nextThreshold - currentThreshold)) * 100
}

export async function awardXp(userId: string, action: keyof typeof XP_REWARDS) {
  const xpAmount = XP_REWARDS[action]
  
  // TODO: Implement XP awarding logic with level calculation
  // This would update user XP, check for level ups, and award badges
  
  return xpAmount
}