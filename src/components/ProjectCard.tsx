import type { Project } from '../data/dashboardData';

type ProjectCardProps = {
    project: Project;
}

export default function ProjectCard({project}: ProjectCardProps){
    return (
        <div className="project-card">
            <div className="project-card-top">
                <div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                </div>

                <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>{project.status}</span>
            </div>


            <div className="project-progress-info">
                <span>Project Progress</span>
                <strong>{project.progress}%</strong>
            </div>

            <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <div className="project-card-footer">
        <span>Due: {project.dueDate}</span>
        <span>{project.teamMembers} Members</span>
      </div>
        </div>
    )
}