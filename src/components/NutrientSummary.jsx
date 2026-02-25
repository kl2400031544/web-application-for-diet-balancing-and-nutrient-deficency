import { formatLabel } from '../utils/calculateNutrients'

function NutrientSummary({ totals, targets }) {
  return (
    <section className="card">
      <h3>Nutrient Summary</h3>
      <div className="summary-grid">
        {Object.keys(targets).map((key) => {
          const consumed = totals[key] || 0
          const target = targets[key]
          const percentage = target ? Math.min((consumed / target) * 100, 100) : 0

          return (
            <article className="summary-item" key={key}>
              <div className="summary-head">
                <span>{formatLabel(key)}</span>
                <span>
                  {consumed.toFixed(1)} / {target}
                </span>
              </div>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${percentage}%` }} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default NutrientSummary
