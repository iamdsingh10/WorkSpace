function Sidebar(){
    return (
        <aside className="sidebar">
            <div className= 'sidebar-logo'>
                WorkSpace
            </div>

            <nav className= 'sidebar-nav'>
                <a href="#" className="nav-link active">
          <span>▦</span>
          Dashboard
        </a>

        <a href="#" className="nav-link">
          <span>▤</span>
          Projects
        </a>

        <a href="#" className="nav-link">
          <span>✓</span>
          Tasks
        </a>

        <a href="#" className="nav-link">
          <span>♙</span>
          Team
        </a>

        <a href="#" className="nav-link">
          <span>⚙</span>
          Settings
        </a>
            </nav>
        </aside>
    )
}

export default Sidebar;