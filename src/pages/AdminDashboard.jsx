import AdminPanel from '../components/AdminPanel'

function AdminDashboard({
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
    <main className="page-wrap">
      <AdminPanel
        targets={targets}
        recommendationRules={recommendationRules}
        onUpdateTarget={onUpdateTarget}
        onUpdateRecommendation={onUpdateRecommendation}
        users={users}
        currentUserId={currentUserId}
        onUpdateUserRole={onUpdateUserRole}
        onDeleteUser={onDeleteUser}
        feedbackItems={feedbackItems}
        onDeleteFeedback={onDeleteFeedback}
      />
    </main>
  )
}

export default AdminDashboard
