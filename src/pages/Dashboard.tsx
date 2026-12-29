import DashboardLayout from "../layouts/DashboardLayouts"
import StatCard from "../components/StatCard";
import ProjectCard from "../components/ProjectCard";
import ActivityItem from "../components/ActivityItem";

import { projects, activities } from "../data/dashboardData";

function Dashboard() {
  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const totalTeamMembers = projects.reduce(
    (total, project) => total + project.teamMembers,
    0
  );

  const averageProgress = Math.round(
    projects.reduce(
      (total, project) => total + project.progress,
      0
    ) / totalProjects
  );

  return (
    <DashboardLayout>

      <div className="dashboard">

        {/* Welcome section */}

        <div className="welcome-section">
          <h1>Good morning, Deepak 👋</h1>
          <p>Here's what's happening with your workspace today.</p>
        </div>

        {/* Statistics */}

        <div className="stats-grid">

          <StatCard
            title="Total Projects"
            value={totalProjects}
            description="All active and completed projects"
          />

          <StatCard
            title="Completed Projects"
            value={completedProjects}
            description="Successfully completed"
          />

          <StatCard
            title="Team Assignments"
            value={totalTeamMembers}
            description="Total project member assignments"
          />

          <StatCard
            title="Average Progress"
            value={averageProgress}
            description="Average project completion (%)"
          />

        </div>

        {/* Recent Projects */}

        <section className="projects-section">

          <div className="section-heading">
            <h2>Recent Projects</h2>
            <span>{totalProjects} Projects</span>
          </div>

          <div className="projects-grid">

            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}

          </div>

        </section>

        {/* Recent Activities */}

        <section className="activity-section">

          <h2>Recent Activity</h2>

          <div className="activity-list">

            {activities.map((activity) => (
              <ActivityItem
                key={activity.id}
                user={activity.user}
                action={activity.action}
                project={activity.project}
                time={activity.time}
              />
            ))}

          </div>

        </section>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;