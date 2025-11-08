import { useMemo, useState } from 'react'
import { flashcardDeck, chapters } from './data.js'
import { ChapterFilter } from './components/ChapterFilter.jsx'
import { FlashcardViewer } from './components/FlashcardViewer.jsx'
import './App.css'

function App() {
  const [selectedChapters, setSelectedChapters] = useState(new Set(chapters))
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  const filteredDeck = useMemo(() => {
    return flashcardDeck.filter((card) => selectedChapters.has(card.chapter))
  }, [selectedChapters])

  const currentCard = filteredDeck[currentIndex] ?? null

  const handleChapterToggle = (chapter) => {
    setCurrentIndex(0)
    setShowAnswer(false)
    setSelectedChapters((prev) => {
      const next = new Set(prev)
      if (next.has(chapter)) {
        next.delete(chapter)
      } else {
        next.add(chapter)
      }
      return next
    })
  }

  const hasCards = filteredDeck.length > 0

  const goToNextCard = () => {
    if (!hasCards) return
    setCurrentIndex((prev) => (prev + 1) % filteredDeck.length)
    setShowAnswer(false)
  }

  const goToPreviousCard = () => {
    if (!hasCards) return
    setCurrentIndex((prev) => {
      const nextIndex = prev - 1
      if (nextIndex < 0) {
        return filteredDeck.length - 1
      }
      return nextIndex
    })
    setShowAnswer(false)
  }

  const toggleReveal = () => {
    if (!hasCards) return
    setShowAnswer((prev) => !prev)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Fundamentals of Research Flashcards</h1>
        <p>Select chapters and review key concepts from Chapters 1 to 3.</p>
      </header>

      <ChapterFilter
        chapters={chapters}
        selectedChapters={selectedChapters}
        onToggle={handleChapterToggle}
      />

      <FlashcardViewer
        hasCards={hasCards}
        showAnswer={showAnswer}
        currentCard={currentCard}
        currentIndex={currentIndex}
        deckSize={filteredDeck.length}
        onReveal={toggleReveal}
        onNext={goToNextCard}
        onPrev={goToPreviousCard}
      />

      <footer className="app-footer">
        <p>
          Tip: Toggle chapters to focus your review. Flashcards loop when you reach the
          end.
        </p>
      </footer>
    </div>
  )
}

export default App
