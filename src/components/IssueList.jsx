function IssueList({ issues }) {
  const groupedIssues = issues.reduce((accumulator, issue) => {
    const severityKey = issue.severity.toLowerCase();
    if (!accumulator[severityKey]) {
      accumulator[severityKey] = [];
    }
    accumulator[severityKey].push(issue);
    return accumulator;
  }, {});

  return (
    <section className="panel" aria-labelledby="issues-heading">
      <div className="panel__header">
        <p className="eyebrow">Issues found</p>
        <h2 id="issues-heading">SEO issues by severity</h2>
      </div>
      <div className="issues-grid">
        {Object.entries(groupedIssues).map(([severity, severityIssues]) => (
          <article key={severity} className={`issue-group issue-group--${severity}`}>
            <h3>{severity}</h3>
            <ul>
              {severityIssues.map((issue) => (
                <li key={issue.id}>
                  <div className="issue-title-row">
                    <strong>{issue.title}</strong>
                    <span>{issue.severity}</span>
                  </div>
                  <p>{issue.description}</p>
                  <p className="issue-impact">Impact: {issue.impact}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default IssueList;
