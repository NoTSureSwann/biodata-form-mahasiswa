/**
 * Simple NLP Utilities for Indonesian Language
 * Handles basic text tokenization, lowercase conversion, and creating Bag of Words (BoW).
 */

// Simple list of indonesian stop words to ignore
const STOP_WORDS = new Set([
  'yang', 'di', 'ke', 'dari', 'pada', 'dalam', 'untuk', 'dengan', 
  'dan', 'atau', 'ini', 'itu', 'juga', 'sudah', 'saya', 'anda', 'kamu', 'dia', 'mereka', 'kita', 'kami'
])

/**
 * Tokenize a text string into an array of lowercase words,
 * removing punctuation and optional stop words.
 * @param {string} text 
 * @param {boolean} removeStopWords 
 * @returns {string[]}
 */
export function tokenize(text, removeStopWords = true) {
  // Lowercase and remove punctuation
  const cleanText = text.toLowerCase().replace(/[^\w\s]/gi, '')
  // Split by spaces
  const words = cleanText.split(/\s+/)
  
  if (removeStopWords) {
    return words.filter(w => w.length > 0 && !STOP_WORDS.has(w))
  }
  return words.filter(w => w.length > 0)
}

/**
 * Stemming is highly complex for Indonesian, so we use a very naive approach
 * for this simple ML model by just using the raw tokenized words.
 * In a real scenario, use Sastrawi or similar.
 * @param {string[]} words 
 * @returns {string[]}
 */
export function stem(words) {
  return words // Naive pass-through for now
}

/**
 * Creates a Bag of Words array representing the given sentence
 * @param {string[]} tokenizedSentence 
 * @param {string[]} allWords (Vocabulary)
 * @returns {number[]} Array of 1s and 0s (or counts) matching the vocabulary length
 */
export function bagOfWords(tokenizedSentence, allWords) {
  const sentenceWords = stem(tokenizedSentence)
  const bag = new Array(allWords.length).fill(0)
  
  sentenceWords.forEach(word => {
    const index = allWords.indexOf(word)
    if (index !== -1) {
      bag[index] = 1
    }
  })
  
  return bag
}

/**
 * Build vocabulary from a dataset of patterns
 * @param {Array<{patterns: string[]}>} intents 
 * @returns {string[]} sorted array of unique words
 */
export function buildVocabulary(intents) {
  const allWords = new Set()
  
  intents.forEach(intent => {
    intent.patterns.forEach(pattern => {
      const words = tokenize(pattern)
      const stemmed = stem(words)
      stemmed.forEach(w => allWords.add(w))
    })
  })
  
  return Array.from(allWords).sort()
}
