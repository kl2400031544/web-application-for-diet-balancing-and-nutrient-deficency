import { useState } from 'react'

function FeedbackPanel({ onSubmitFeedback }) {
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const text = message.trim()
    if (!text) return

    onSubmitFeedback(text)
    setMessage('')
    setSubmitted(true)
  }

  return (
    <section className="card">
      <h3>Feedback</h3>
      <p>Share your experience or suggestions to improve this app.</p>

      <form className="feedback-form" onSubmit={handleSubmit}>
        <textarea
          rows="4"
          placeholder="Write your feedback here..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <button type="submit">Submit Feedback</button>
      </form>

      {submitted ? <p className="muted-text">Feedback submitted. Admin can view it now.</p> : null}
    </section>
  )
}

export default FeedbackPanel
