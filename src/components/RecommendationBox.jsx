import { formatLabel } from '../utils/calculateNutrients'

function RecommendationBox({ deficiencies, recommendationRules, age, ageProfile }) {
  const nutrientSection = deficiencies.length ? (
    <ul className="recommendation-list">
      {deficiencies.map((item) => (
        <li key={item.nutrient}>
          <strong>{formatLabel(item.nutrient)}:</strong> {recommendationRules[item.nutrient]}
        </li>
      ))}
    </ul>
  ) : (
    <p>Great progress. No nutrient gaps were detected for the selected targets.</p>
  )

  if (!deficiencies.length) {
    return (
      <section className="card good-box">
        <h3>Recommendations</h3>
        {nutrientSection}
        <div className="age-section">
          <p className="age-badge">
            Age {age}: {ageProfile.label}
          </p>
          <ul className="recommendation-list">
            {ageProfile.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <section className="card">
      <h3>Recommendations</h3>
      {nutrientSection}
      <div className="age-section">
        <p className="age-badge">
          Age {age}: {ageProfile.label}
        </p>
        <ul className="recommendation-list">
          {ageProfile.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RecommendationBox
