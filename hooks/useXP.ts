'use client'

import { useState, useEffect } from 'react'

export const XP_THRESHOLDS = {
  1: 0,      // Explorer
  2: 500,    // Inventor
  3: 1200,   // Builder
  4: 2000,   // Tester
  5: 3000,   // Pitcher
  6: 4500,   // Founder
}

export const LEVEL_NAMES = {
  1: 'Explorer',
  2: 'Inventor',
  3: 'Builder',
  4: 'Tester',
  5: 'Pitcher',
  6: 'Founder',
}

export const XP_REWARDS = {
  capsule: 50,
  assignment: 100,
  milestone: 200,
  phaseCompletion: 500,
}

export interface UserGameState {
  totalXP: number
  level: number
  badges: string[]
  capsuleCompleted: string[]
  assignmentCompleted: string[]
}

const STORAGE_KEY = 'seedly_game_state'

const defaultState: UserGameState = {
  totalXP: 0,
  level: 1,
  badges: [],
  capsuleCompleted: [],
  assignmentCompleted: [],
}

export function useXP() {
  const [gameState, setGameState] = useState<UserGameState>(defaultState)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setGameState(JSON.parse(stored))
      } catch (e) {
        console.error('[v0] Failed to parse game state:', e)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState))
    }
  }, [gameState, isLoaded])

  const calculateLevel = (xp: number): number => {
    for (let level = 6; level >= 1; level--) {
      if (xp >= XP_THRESHOLDS[level as keyof typeof XP_THRESHOLDS]) {
        return level
      }
    }
    return 1
  }

  const addXP = (amount: number, source: 'capsule' | 'assignment' | 'milestone' | 'phaseCompletion') => {
    setGameState((prev) => {
      const newXP = prev.totalXP + amount
      const newLevel = calculateLevel(newXP)
      return {
        ...prev,
        totalXP: newXP,
        level: newLevel,
      }
    })
  }

  const markCapsuleComplete = (capsuleId: string) => {
    setGameState((prev) => {
      if (prev.capsuleCompleted.includes(capsuleId)) return prev
      return {
        ...prev,
        capsuleCompleted: [...prev.capsuleCompleted, capsuleId],
      }
    })
  }

  const markAssignmentComplete = (assignmentId: string) => {
    setGameState((prev) => {
      if (prev.assignmentCompleted.includes(assignmentId)) return prev
      return {
        ...prev,
        assignmentCompleted: [...prev.assignmentCompleted, assignmentId],
      }
    })
  }

  const unlockBadge = (badgeId: string) => {
    setGameState((prev) => {
      if (prev.badges.includes(badgeId)) return prev
      return {
        ...prev,
        badges: [...prev.badges, badgeId],
      }
    })
  }

  const getXPToNextLevel = (): number => {
    const nextLevel = gameState.level < 6 ? gameState.level + 1 : 6
    const thresholds = XP_THRESHOLDS as Record<number, number>
    return Math.max(0, thresholds[nextLevel] - gameState.totalXP)
  }

  const getLevelProgress = (): number => {
    const thresholds = XP_THRESHOLDS as Record<number, number>
    const currentThreshold = thresholds[gameState.level] || 0
    const nextThreshold = gameState.level < 6 ? thresholds[gameState.level + 1] : thresholds[6]
    
    if (nextThreshold === currentThreshold) return 100
    
    const progress = ((gameState.totalXP - currentThreshold) / (nextThreshold - currentThreshold)) * 100
    return Math.min(100, Math.max(0, progress))
  }

  return {
    gameState,
    addXP,
    markCapsuleComplete,
    markAssignmentComplete,
    unlockBadge,
    getXPToNextLevel,
    getLevelProgress,
    isLoaded,
  }
}
