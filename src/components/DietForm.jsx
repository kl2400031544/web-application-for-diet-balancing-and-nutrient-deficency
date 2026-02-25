import { useMemo, useState } from 'react'

function DietForm({ foods, onAnalyze, age, onAgeChange }) {
  const foodSuggestionsId = 'food-suggestions'
  const initialEntry = useMemo(() => ({ food: foods[0] || '', quantity: 1 }), [foods])
  const [entries, setEntries] = useState([initialEntry])

  const updateEntry = (index, field, value) => {
    setEntries((prev) =>
      prev.map((entry, i) => (i === index ? { ...entry, [field]: value } : entry)),
    )
  }

  const addRow = () => {
    setEntries((prev) => [...prev, { food: foods[0] || '', quantity: 1 }])
  }

  const removeRow = (index) => {
    setEntries((prev) => (prev.length === 1 ? prev : prev.filter((_, i) => i !== index)))
  }

  const submitForm = (event) => {
    event.preventDefault()
    const cleaned = entries
      .map((item) => ({ ...item, food: item.food.trim() }))
      .filter((item) => item.food && Number(item.quantity) > 0)
    onAnalyze(cleaned)
  }

  return (
    <form className="card" onSubmit={submitForm}>
      <h3>Diet Input</h3>
      <p>Enter foods consumed today. Quantity represents servings.</p>
      <div>
        <p className="muted-text">Available food items to enter:</p>
        <div className="food-chip-list">
          {foods.map((food) => (
            <span className="food-chip" key={food}>
              {food}
            </span>
          ))}
        </div>
      </div>
      <div className="age-row">
        <label htmlFor="age-input">Age</label>
        <input
          id="age-input"
          type="number"
          min="5"
          max="80"
          value={age}
          onChange={(event) => onAgeChange(event.target.value)}
        />
      </div>

      {entries.map((entry, index) => (
        <div className="form-row" key={`${entry.food}-${index}`}>
          <input
            type="text"
            list={foodSuggestionsId}
            placeholder="Type food name"
            value={entry.food}
            onChange={(event) => updateEntry(index, 'food', event.target.value)}
          />
          <input
            type="number"
            min="0.25"
            step="0.25"
            value={entry.quantity}
            onChange={(event) => updateEntry(index, 'quantity', event.target.value)}
          />
          <button type="button" className="ghost-btn" onClick={() => removeRow(index)}>
            Remove
          </button>
        </div>
      ))}
      <datalist id={foodSuggestionsId}>
        {foods.map((food) => (
          <option value={food} key={food} />
        ))}
      </datalist>

      <div className="action-row">
        <button type="button" className="ghost-btn" onClick={addRow}>
          Add Food
        </button>
        <button type="submit">Analyze Intake</button>
      </div>
    </form>
  )
}

export default DietForm
