import { formatLabel } from '../utils/calculateNutrients'

function AdminPanel({
  targets,
  recommendationRules,
  onUpdateTarget,
  onUpdateRecommendation,
  users,
  currentUserId,
  onUpdateUserRole,
  onDeleteUser,
  feedbackItems,
  onDeleteFeedback,
}) {
  return (
    <>
      <section className="card">
        <h3>Admin Panel</h3>
        <p>Manage target nutrients and recommendation messages used for users.</p>

        <div className="admin-grid">
          {Object.keys(targets).map((key) => (
            <article className="admin-item" key={key}>
              <label htmlFor={`target-${key}`}>{formatLabel(key)} Target</label>
              <input
                id={`target-${key}`}
                type="number"
                min="0"
                value={targets[key]}
                onChange={(event) => onUpdateTarget(key, event.target.value)}
              />

              <label htmlFor={`rule-${key}`}>{formatLabel(key)} Recommendation</label>
              <textarea
                id={`rule-${key}`}
                rows="3"
                value={recommendationRules[key]}
                onChange={(event) => onUpdateRecommendation(key, event.target.value)}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>User Management</h3>
        <p>View registered users and manage their role or account.</p>
        <div className="user-table-wrap">
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isSelf = user.id === currentUserId
                return (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        value={user.role}
                        onChange={(event) => onUpdateUserRole(user.id, event.target.value)}
                        disabled={isSelf}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={() => onDeleteUser(user.id)}
                        disabled={isSelf}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h3>User Feedback</h3>
        <p>Read feedback submitted by users.</p>
        {feedbackItems.length ? (
          <div className="user-table-wrap">
            <table className="user-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Feedback</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {feedbackItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.userName}</td>
                    <td>{item.userEmail}</td>
                    <td>{item.text}</td>
                    <td>{item.date}</td>
                    <td>
                      <button
                        type="button"
                        className="danger-btn"
                        onClick={() => onDeleteFeedback(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="muted-text">No feedback available yet.</p>
        )}
      </section>
    </>
  )
}

export default AdminPanel
