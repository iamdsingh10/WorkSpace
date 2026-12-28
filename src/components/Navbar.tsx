export default function Navbar(){
    return (
        <header className='navbar'>
             <div className="navbar-left">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your overview.</p>
      </div>

      <div className="navbar-right">
        <button className="notification-btn">
          ♧
        </button>

        <div className="user-profile">
          <div className="user-avatar">D</div>

          <div>
            <h4>Deepak</h4>
            <span>Administrator</span>
          </div>
        </div>
      </div>
        </header>
    )
}