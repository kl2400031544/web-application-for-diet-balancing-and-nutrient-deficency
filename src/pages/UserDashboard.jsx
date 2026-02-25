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
  const ageProfile = getAgeProfile(age)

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
      <FeedbackPanel onSubmitFeedback={onSubmitFeedback} />
    </main>
  )
}

export default UserDashboard
