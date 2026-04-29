import { useState } from "react";
import { analyzeSentiment } from "../api/aiClient";
import "../styles/sentimentDisplay.css";

function SentimentDisplay({ reviewText = null, showForm = true }) {
  const [text, setText] = useState(reviewText || "");
  const [sentiment, setSentiment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter some text to analyze");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await analyzeSentiment(text);
      setSentiment(result);
    } catch (err) {
      console.error("Error analyzing sentiment:", err);
      setError("Failed to analyze sentiment");
      setSentiment(null);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentimentType) => {
    switch (sentimentType) {
      case "POSITIVE":
        return "#34c759";
      case "NEGATIVE":
        return "#ff3b30";
      case "NEUTRAL":
        return "#8e8e93";
      default:
        return "#0071e3";
    }
  };

  const getSentimentEmoji = (sentimentType) => {
    switch (sentimentType) {
      case "POSITIVE":
        return "😊";
      case "NEGATIVE":
        return "😞";
      case "NEUTRAL":
        return "😐";
      default:
        return "🤔";
    }
  };

  return (
    <div className="sentiment-container">
      {showForm && (
        <div className="sentiment-form">
          <label>Review Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your review text here..."
            rows="4"
            className="sentiment-textarea"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="sentiment-analyze-btn"
          >
            {loading ? "🤖 Analyzing..." : "🤖 Analyze Sentiment"}
          </button>
          {error && <div className="sentiment-error">{error}</div>}
        </div>
      )}

      {sentiment && (
        <div className="sentiment-result">
          <div
            className="sentiment-badge"
            style={{ borderColor: getSentimentColor(sentiment.sentiment) }}
          >
            <span className="sentiment-emoji">
              {getSentimentEmoji(sentiment.sentiment)}
            </span>
            <div className="sentiment-info">
              <span className="sentiment-type">{sentiment.sentiment}</span>
              <span className="sentiment-confidence">
                {Math.round(sentiment.confidence * 100)}% confidence
              </span>
            </div>
          </div>

          <div className="sentiment-keywords">
            <div className="keywords-section">
              <h4>Positive Keywords</h4>
              <p className="keyword-count">Found: {sentiment.positiveKeywords}</p>
            </div>
            <div className="keywords-section">
              <h4>Negative Keywords</h4>
              <p className="keyword-count">Found: {sentiment.negativeKeywords}</p>
            </div>
          </div>

          {sentiment.explanation && (
            <div className="sentiment-explanation">
              <strong>Analysis:</strong> {sentiment.explanation}
            </div>
          )}

          <button
            onClick={() => setSentiment(null)}
            className="sentiment-clear-btn"
          >
            Clear Result
          </button>
        </div>
      )}
    </div>
  );
}

export default SentimentDisplay;
