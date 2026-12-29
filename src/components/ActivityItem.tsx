interface ActivityItemProps {
    user: string;
    action: string;
    project: string;
    time: string;
}

export default function ActivityItem({user, action, project, time}: ActivityItemProps){
    return (
        <div className="activity-item">
            <div className="activity-avatar">
        {user.charAt(0)}
      </div>

      <div className="activity-details">
        <p>
          <strong>{user}</strong> {action}{" "}
          <strong>{project}</strong>
        </p>

        <span>{time}</span>
      </div>
        </div>
    )
}