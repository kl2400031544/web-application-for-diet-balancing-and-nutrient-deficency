function Home({ onNavigate }) {
  return (
    <main className="page-wrap">
      <section className="hero">
        <h1>Diet Balance and Nutrient Deficit Detection</h1>
        <p>
          A web application that helps children and adolescents track daily nutrient intake,
          identify deficiencies, and receive diet recommendations.
        </p>
        <div className="action-row">
          <button type="button" onClick={() => onNavigate('user')}>
            Go to User Dashboard
          </button>
          <button type="button" className="ghost-btn" onClick={() => onNavigate('admin')}>
            Go to Admin Dashboard
          </button>
        </div>
      </section>

      <section className="card">
        <h3>Roles</h3>
        <p>
          <strong>Admin:</strong> Manage nutritional data, update dietary recommendations, track
          user health data.
        </p>
        <p>
          <strong>User:</strong> Input dietary habits, receive personalized diet plans, monitor
          nutrient intake.
        </p>
      </section>
    </main>
  )
}

export default Home
