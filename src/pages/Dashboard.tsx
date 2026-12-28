import DashboardLayouts from "../layouts/DashboardLayouts";

export default function Dashboard(){
    return (
        <DashboardLayouts>
            <div className="dashboard">
                <div className="welcome-section">
                    <h1>Good Morning, Deepak👋</h1>
                  <p>Here's what's happening with your workspace today.</p>
                </div>
                <div className="stats-grid">
          <div className="stat-card">
            <p>Total Projects</p>
            <h2>12</h2>
            <span>+2 this month</span>
          </div>

          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>48</h2>
            <span>+8 this week</span>
          </div>

          <div className="stat-card">
            <p>Completed Tasks</p>
            <h2>32</h2>
            <span>67% completion</span>
          </div>

          <div className="stat-card">
            <p>Team Members</p>
            <h2>8</h2>
            <span>Active members</span>
          </div>
        </div>

        <div className="projects-section">
          <h2>Recent Projects</h2>

          <div className="project-placeholder">
            <h3>Website Redesign</h3>
            <p>Project progress: 75%</p>
          </div>

          <div className="project-placeholder">
            <h3>Mobile Application</h3>
            <p>Project progress: 45%</p>
          </div>

          <div className="project-placeholder">
            <h3>Marketing Campaign</h3>
            <p>Project progress: 90%</p>
          </div>
        </div>
            </div>
        </DashboardLayouts>
    )
}