const ProjectCard = ({ title, description, link, isOwn, onSelect }) => {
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
      <div className="btn-row">
        {link && (
          <a className="btn" href={link} target="_blank" rel="noreferrer">
            Visit
          </a>
        )}
        <button type="button" className="btn red" onClick={() => onSelect(title)}>
          Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
