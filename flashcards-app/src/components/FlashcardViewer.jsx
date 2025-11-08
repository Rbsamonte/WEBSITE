import PropTypes from 'prop-types'

export function FlashcardViewer({
  hasCards,
  showAnswer,
  currentCard,
  currentIndex,
  deckSize,
  onReveal,
  onNext,
  onPrev
}) {
  return (
    <section className="flashcard-area">
      {currentCard ? (
        <div className="flashcard" role="group" aria-label="Flashcard">
          <div className="flashcard-meta">
            <span className="flashcard-chapter">{currentCard.chapter}</span>
            <span className="flashcard-topic">{currentCard.topic}</span>
          </div>
          <div className="flashcard-body">
            <p className="flashcard-question">{currentCard.question}</p>
            <div
              className={`flashcard-answer ${showAnswer ? 'visible' : ''}`}
              aria-hidden={!showAnswer}
            >
              {currentCard.answer}
            </div>
            <button className="reveal-btn" onClick={onReveal}>
              {showAnswer ? 'Hide Answer' : 'Show Answer'}
            </button>
          </div>
          <div className="flashcard-controls">
            <button onClick={onPrev} disabled={!hasCards}>
              Previous
            </button>
            <span>
              {deckSize === 0 ? '0 / 0' : `${currentIndex + 1} / ${deckSize}`}
            </span>
            <button onClick={onNext} disabled={!hasCards}>
              Next
            </button>
          </div>
        </div>
      ) : (
        <div className="flashcard-placeholder">
          <p>Select a chapter to load flashcards.</p>
        </div>
      )}
    </section>
  )
}

FlashcardViewer.propTypes = {
  hasCards: PropTypes.bool.isRequired,
  showAnswer: PropTypes.bool.isRequired,
  currentCard: PropTypes.shape({
    chapter: PropTypes.string,
    topic: PropTypes.string,
    question: PropTypes.string,
    answer: PropTypes.string
  }),
  currentIndex: PropTypes.number.isRequired,
  deckSize: PropTypes.number.isRequired,
  onReveal: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
  onPrev: PropTypes.func.isRequired
}

FlashcardViewer.defaultProps = {
  currentCard: null
}
