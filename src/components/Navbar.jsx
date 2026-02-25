function Navbar({ activePage, onNavigate, currentUser, onLogout }) {
  const navItems = [
    { key: 'home', label: 'Home', visible: true },
    { key: 'user', label: 'User Dashboard', visible: true },
    { key: 'admin', label: 'Admin Dashboard', visible: currentUser?.role === 'admin' },
  ]

  return (
    <header className="nav-wrap">
      <div className="brand">Nutrition Diet App</div>
      <nav className="nav-list">
        {navItems
          .filter((item) => item.visible)
          .map((item) => (
            <button
              key={item.key}
              className={activePage === item.key ? 'nav-btn active' : 'nav-btn'}
              onClick={() => onNavigate(item.key)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        <span className="user-chip">{currentUser?.name}</span>
        <button type="button" className="ghost-btn" onClick={onLogout}>
          Logout
        </button>
      </nav>
    </header>
  )
}

export default Navbar
