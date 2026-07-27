function SeoScoreCard({ score, summary }) {
  return (
    <section className="score-card" aria-labelledby="score-heading">
      <div className="score-card__header">
        <p className="eyebrow">SEO score</p>
        <h2 id="score-heading">Overall performance</h2>
      </div>
      <div className="score-card__main" aria-live="polite">
        <div className="score-ring" aria-label={`SEO score ${score} out of 100`}>
          <span>{score}</span>
        </div>
        <p>{summary}</p>
      </div>
    </section>
  );
}

export default SeoScoreCard;
