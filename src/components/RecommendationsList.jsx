function RecommendationsList({ recommendations }) {
  return (
    <section className="panel" aria-labelledby="recommendations-heading">
      <div className="panel__header">
        <p className="eyebrow">Recommendations</p>
        <h2 id="recommendations-heading">Actionable next steps</h2>
      </div>
      <ul className="recommendation-list">
        {recommendations.map((recommendation) => (
          <li key={recommendation.id} className="recommendation-card">
            <div className="recommendation-card__header">
              <strong>{recommendation.title}</strong>
              <span>{recommendation.priority}</span>
            </div>
            <p>{recommendation.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default RecommendationsList;
