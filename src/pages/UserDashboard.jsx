import { useState } from 'react'
import DietForm from '../components/DietForm'
import NutrientSummary from '../components/NutrientSummary'
import RecommendationBox from '../components/RecommendationBox'
import FeedbackPanel from '../components/FeedbackPanel'
import { getAgeProfile } from '../utils/calculateNutrients'

function UserDashboard({
  foods,
  onAnalyze,
  totals,
  targets,
  deficiencies,
  recommendationRules,
  onSubmitFeedback,
}) {
  const [age, setAge] = useState(12)
  const [smartFoodInput, setSmartFoodInput] = useState('')
  const [showSmartSuggestions, setShowSmartSuggestions] = useState(false)
  const [smartFoodMessage, setSmartFoodMessage] = useState('')
  const [recommendationAge, setRecommendationAge] = useState('')
  const [selectedHealthIssue, setSelectedHealthIssue] = useState('None')
  const [advancedRecommendation, setAdvancedRecommendation] = useState(null)
  const [advancedWarning, setAdvancedWarning] = useState('')
  const ageProfile = getAgeProfile(age)
  const smartFoodRecommendations = ['rice', 'milk', 'egg', 'spinach', 'apple', 'chicken']
  const filteredSmartSuggestions = smartFoodRecommendations.filter((food) =>
    food.toLowerCase().includes(smartFoodInput.trim().toLowerCase()),
  )
  const baseDietPlans = {
    None: {
      recommendedFoods: ['Seasonal fruits', 'Vegetables', 'Whole grains', 'Nuts', 'Water'],
      foodsToAvoid: ['Sugary drinks', 'Deep-fried snacks', 'Frequent junk food'],
      healthAdvice: 'Maintain a balanced diet with variety from all food groups.',
    },
    'Iron Deficiency': {
      recommendedFoods: ['Spinach', 'Red meat', 'Beans', 'Lentils', 'Dates'],
      foodsToAvoid: ['Tea immediately after meals', 'Excess coffee', 'Ultra-processed snacks'],
      healthAdvice: 'Focus on iron-rich foods and include vitamin C sources for better absorption.',
    },
    'Low Calcium': {
      recommendedFoods: ['Milk', 'Yogurt', 'Almonds', 'Ragi', 'Paneer'],
      foodsToAvoid: ['Excess soft drinks', 'Very salty packaged foods'],
      healthAdvice: 'Include calcium-rich foods daily to support bones and teeth.',
    },
    'Low Protein': {
      recommendedFoods: ['Eggs', 'Chicken', 'Fish', 'Paneer', 'Chickpeas'],
      foodsToAvoid: ['Sugary foods', 'Refined snacks', 'Low-nutrient meals'],
      healthAdvice: 'Add quality protein in each meal to support growth and repair.',
    },
    Obesity: {
      recommendedFoods: ['Lean proteins', 'Vegetable salads', 'Whole grains', 'Soups'],
      foodsToAvoid: ['Junk food', 'Sugary drinks', 'Fried foods', 'Sweets'],
      healthAdvice: 'Prefer low-calorie nutrient-dense meals with regular physical activity.',
    },
    Diabetes: {
      recommendedFoods: ['Whole grains', 'Leafy vegetables', 'Beans', 'Nuts', 'Low-GI fruits'],
      foodsToAvoid: ['White sugar', 'Sweets', 'Refined flour foods', 'Soft drinks'],
      healthAdvice: 'Choose low glycemic foods and keep meal timing consistent.',
    },
  }

  const getAgeGroup = (value) => {
    if (value >= 1 && value <= 12) return 'Child'
    if (value >= 13 && value <= 19) return 'Teen'
    if (value >= 20 && value <= 50) return 'Adult'
    if (value >= 51) return 'Senior'
    return ''
  }

  const handleAnalyzeSmartFood = () => {
    const normalizedFood = smartFoodInput.trim().toLowerCase()
    if (!normalizedFood) {
      setSmartFoodMessage('Please enter a food item before analyzing.')
      return
    }

    const foundInRecommendations = smartFoodRecommendations.some((food) => food === normalizedFood)
    if (foundInRecommendations) {
      setSmartFoodMessage(
        `${smartFoodInput.trim()} is in our recommended list. Good choice for a balanced diet.`,
      )
      return
    }

    setSmartFoodMessage('Food not in database, but make sure it is healthy.')
  }

  const handleGenerateAdvancedRecommendation = () => {
    const numericAge = Number(recommendationAge)
    if (!recommendationAge || Number.isNaN(numericAge) || numericAge < 1) {
      setAdvancedWarning('Please enter a valid age (1 or above).')
      setAdvancedRecommendation(null)
      return
    }

    setAdvancedWarning('')
    const ageGroup = getAgeGroup(numericAge)
    const selectedPlan = baseDietPlans[selectedHealthIssue] || baseDietPlans.None

    let recommendedFoods = [...selectedPlan.recommendedFoods]
    let foodsToAvoid = [...selectedPlan.foodsToAvoid]
    let healthAdvice = selectedPlan.healthAdvice

    if (ageGroup === 'Child') {
      recommendedFoods = [...recommendedFoods, 'Homemade balanced meals', 'Fresh fruit portions']
      foodsToAvoid = [...foodsToAvoid, 'Packaged sugary snacks']
      healthAdvice = `${healthAdvice} Prioritize growth-focused meals and regular meal timings.`
    } else if (ageGroup === 'Teen') {
      recommendedFoods = [...recommendedFoods, 'Protein-rich breakfast', 'Calcium-rich snacks']
      foodsToAvoid = [...foodsToAvoid, 'Frequent fast food']
      healthAdvice = `${healthAdvice} Support growth and energy needs with nutrient-dense foods.`
      if (selectedHealthIssue === 'Obesity') {
        recommendedFoods = ['Boiled eggs', 'Grilled chicken', 'Leafy salads', 'Whole grains', 'Soups']
        foodsToAvoid = ['Junk food', 'Chips', 'Sugary beverages', 'Deep-fried foods']
        healthAdvice =
          'For teens with obesity, focus on high-protein low-fat meals and avoid junk food.'
      }
    } else if (ageGroup === 'Adult') {
      if (selectedHealthIssue === 'Iron Deficiency') {
        recommendedFoods = ['Spinach', 'Red meat', 'Beans', 'Lentils', 'Citrus fruits']
        foodsToAvoid = ['Tea with meals', 'Excess coffee', 'Highly processed foods']
        healthAdvice = 'Adult iron deficiency plan: include iron-rich meals and vitamin C daily.'
      } else {
        recommendedFoods = [...recommendedFoods, 'Fiber-rich meals', 'Hydration through the day']
        healthAdvice = `${healthAdvice} Keep portions balanced to support long-term health.`
      }
    } else if (ageGroup === 'Senior') {
      recommendedFoods = [...recommendedFoods, 'Soft high-fiber foods', 'Warm soups']
      foodsToAvoid = [...foodsToAvoid, 'Very salty foods']
      healthAdvice = `${healthAdvice} Prefer easy-to-digest meals and regular hydration.`
      if (selectedHealthIssue === 'Low Calcium') {
        recommendedFoods = ['Milk', 'Yogurt', 'Almonds', 'Paneer', 'Fortified cereals']
        foodsToAvoid = ['Excess soda', 'High-salt packaged foods']
        healthAdvice =
          'For seniors with low calcium, include milk, yogurt, almonds, and other calcium-rich foods daily.'
      }
    }

    setAdvancedRecommendation({
      ageGroup,
      healthIssue: selectedHealthIssue,
      recommendedFoods,
      foodsToAvoid,
      healthAdvice,
    })
  }

  return (
    <main className="page-wrap">
      <DietForm foods={foods} onAnalyze={onAnalyze} age={age} onAgeChange={setAge} />
      <NutrientSummary totals={totals} targets={targets} />
      <RecommendationBox
        deficiencies={deficiencies}
        recommendationRules={recommendationRules}
        age={age}
        ageProfile={ageProfile}
      />
      <section className="card">
        <h3>Smart Food Input</h3>
        <div className="diet-planner-controls">
          <label htmlFor="smartFoodInput">Enter Food</label>
          <div style={{ position: 'relative' }}>
            <input
              id="smartFoodInput"
              type="text"
              value={smartFoodInput}
              placeholder="Type food name"
              onChange={(event) => {
                setSmartFoodInput(event.target.value)
                setShowSmartSuggestions(true)
              }}
              onFocus={() => setShowSmartSuggestions(true)}
              onBlur={() => {
                setTimeout(() => setShowSmartSuggestions(false), 120)
              }}
            />
            {showSmartSuggestions && smartFoodInput.trim() && filteredSmartSuggestions.length > 0 && (
              <ul
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  margin: '0.25rem 0 0',
                  padding: '0.3rem',
                  listStyle: 'none',
                  border: '1px solid #cdd9e5',
                  borderRadius: '10px',
                  background: '#fff',
                  zIndex: 10,
                  maxHeight: '150px',
                  overflowY: 'auto',
                }}
              >
                {filteredSmartSuggestions.map((food) => (
                  <li key={food}>
                    <button
                      type="button"
                      className="ghost-btn"
                      style={{ width: '100%', textAlign: 'left' }}
                      onMouseDown={() => {
                        setSmartFoodInput(food)
                        setShowSmartSuggestions(false)
                      }}
                    >
                      {food}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="button" onClick={handleAnalyzeSmartFood}>
            Analyze Food
          </button>
          {smartFoodMessage && <p className="muted-text">{smartFoodMessage}</p>}
        </div>
      </section>
      <section className="card diet-planner-card">
        <h3>Advanced Diet Recommendation</h3>
        <div className="diet-planner-controls">
          <label htmlFor="recommendationAgeInput">Age</label>
          <input
            id="recommendationAgeInput"
            type="number"
            min="1"
            value={recommendationAge}
            onChange={(event) => setRecommendationAge(event.target.value)}
            placeholder="Enter age"
          />

          <label htmlFor="healthIssueSelect">Health Issue</label>
          <select
            id="healthIssueSelect"
            value={selectedHealthIssue}
            onChange={(event) => setSelectedHealthIssue(event.target.value)}
          >
            <option value="None">None</option>
            <option value="Iron Deficiency">Iron Deficiency</option>
            <option value="Low Calcium">Low Calcium</option>
            <option value="Low Protein">Low Protein</option>
            <option value="Obesity">Obesity</option>
            <option value="Diabetes">Diabetes</option>
          </select>

          <button type="button" onClick={handleGenerateAdvancedRecommendation}>
            Generate Recommendation
          </button>
          {advancedWarning && <p className="error-text">{advancedWarning}</p>}
        </div>

        {advancedRecommendation && (
          <div className="diet-plan-result">
            <h4>Age Group</h4>
            <p>{advancedRecommendation.ageGroup}</p>

            <h4>Health Issue</h4>
            <p>{advancedRecommendation.healthIssue}</p>

            <h4>Recommended Foods</h4>
            <ul>
              {advancedRecommendation.recommendedFoods.map((food) => (
                <li key={`rec-${food}`}>{food}</li>
              ))}
            </ul>

            <h4>Foods To Avoid</h4>
            <ul>
              {advancedRecommendation.foodsToAvoid.map((food) => (
                <li key={`avoid-${food}`}>{food}</li>
              ))}
            </ul>

            <h4>Health Advice</h4>
            <p>{advancedRecommendation.healthAdvice}</p>
          </div>
        )}
      </section>
      <FeedbackPanel onSubmitFeedback={onSubmitFeedback} />
    </main>
  )
}

export default UserDashboard
