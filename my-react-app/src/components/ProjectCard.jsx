const ProjectCard = ({ title, description, link, isOwn }) => {
  const cardStyle = {
    borderLeft: `3px solid ${isOwn ? "#2bff88" : "#f2a541"}`,
  };

  let badge;
  if (isOwn) {
    badge = <small className="badge own">Own work</small>;
  } else {
    badge = <small className="badge">External resource</small>;
  }

  return (
    <div className="card" style={cardStyle}>
      <h3>{title}</h3>
      {badge}
      <p>{description}</p>
      {link && (
        <div className="btn-row">
          <a className="btn" href={link} target="_blank" rel="noreferrer">
            Visit
          </a>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
