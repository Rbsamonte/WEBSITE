
import PropTypes from 'prop-types'

export function ChapterFilter({ chapters, selectedChapters, onToggle }) {
  return (
    <section className="chapter-toggle">
      <h2>Chapters</h2>
      <div className="toggle-grid">
        {chapters.map((chapter) => (
          <button
            key={chapter}
            className={`toggle-chip ${selectedChapters.has(chapter) ? 'active' : ''}`}
            onClick={() => onToggle(chapter)}
          >
            {chapter}
          </button>
        ))}
      </div>
      {selectedChapters.size === 0 && <p className="empty-state">Select at least one chapter to begin.</p>}
    </section>
  )
}

ChapterFilter.propTypes = {
  chapters: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedChapters: PropTypes.instanceOf(Set).isRequired,
  onToggle: PropTypes.func.isRequired
}
