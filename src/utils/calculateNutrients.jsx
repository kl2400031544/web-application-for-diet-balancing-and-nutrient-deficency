export function calculateNutrients(entries, nutrientDatabase) {
  return entries.reduce(
    (totals, entry) => {
      const foodKey = (entry.food || '').trim().toLowerCase()
      const nutrientItem = nutrientDatabase[foodKey]
      if (!nutrientItem) {
        return totals
      }

      const qty = Number(entry.quantity) || 0
      totals.calories += nutrientItem.calories * qty
      totals.protein += nutrientItem.protein * qty
      totals.iron += nutrientItem.iron * qty
      totals.calcium += nutrientItem.calcium * qty
      totals.vitaminA += nutrientItem.vitaminA * qty
      return totals
    },
    { calories: 0, protein: 0, iron: 0, calcium: 0, vitaminA: 0 },
  )
}

export function getDeficiencies(consumed, targets) {
  return Object.keys(targets)
    .map((key) => ({
      nutrient: key,
      consumed: consumed[key] || 0,
      target: targets[key],
      gap: Math.max((targets[key] || 0) - (consumed[key] || 0), 0),
    }))
    .filter((item) => item.gap > 0)
}

export function formatLabel(value) {
  return value.replace('vitaminA', 'Vitamin A').replace(/^./, (s) => s.toUpperCase())
}

export function getAgeProfile(ageValue) {
  const age = Number(ageValue) || 0

  if (age <= 12) {
    return {
      label: 'Child (5-12 years)',
      tips: [
        'Include milk, eggs, lentils, and leafy vegetables daily for growth.',
        'Give at least 2 fruits and 2 vegetable servings each day.',
        'Ensure 60 minutes of active play and 9-11 hours of sleep.',
      ],
    }
  }

  if (age <= 18) {
    return {
      label: 'Adolescent (13-18 years)',
      tips: [
        'Increase protein and iron with pulses, eggs, fish, lean meat, and spinach.',
        'Maintain regular meals with whole grains, nuts, and calcium-rich foods.',
        'Target 60 minutes of exercise and 8-10 hours of sleep.',
      ],
    }
  }

  return {
    label: 'Adult (19+ years)',
    tips: [
      'Keep a balanced plate: half vegetables, quarter protein, quarter whole grains.',
      'Prioritize fiber, hydration, and controlled sugar/salt intake.',
      'Aim for 150 minutes of weekly activity and 7-9 hours of sleep.',
    ],
  }
}
