import { useState } from "react";
import SentimentDisplay from "../components/SentimentDisplay";
import "../styles/reviewAnalysis.css";

function ReviewAnalysisPage() {
  const [activeTab, setActiveTab] = useState("demo");

  const sampleReviews = [
    "This product is absolutely amazing! I love it, excellent quality!",
    "Terrible quality, waste of money. Very disappointed.",
    "It's okay, nothing special but works fine.",
    "Incredible! Far exceeded my expectations. Highly recommend!",
    "Broken on arrival, horrible customer service, never buying again.",
  ];

  return (
    <section className="page-wrap review-analysis-page">
      <div className="review-analysis-hero">
        <h1>🤖 AI Review Analyzer</h1>
        <p>Analyze customer sentiment in product reviews using advanced NLP</p>
      </div>

      <div className="review-analysis-tabs">
        <button
          className={`tab-button ${activeTab === "demo" ? "active" : ""}`}
          onClick={() => setActiveTab("demo")}
        >
          ✏️ Analyze Your Review
        </button>
        <button
          className={`tab-button ${activeTab === "samples" ? "active" : ""}`}
          onClick={() => setActiveTab("samples")}
        >
          📚 Sample Reviews
        </button>
        <button
          className={`tab-button ${activeTab === "info" ? "active" : ""}`}
          onClick={() => setActiveTab("info")}
        >
          ℹ️ How It Works
        </button>
      </div>

      <div className="review-analysis-content">
        {activeTab === "demo" && (
          <div className="tab-pane">
            <SentimentDisplay showForm={true} />
          </div>
        )}

        {activeTab === "samples" && (
          <div className="tab-pane samples-tab">
            <h2>Try Sample Reviews</h2>
            <p className="samples-description">
              Click on any sample review below to analyze it
            </p>
            <div className="samples-grid">
              {sampleReviews.map((review, index) => (
                <button
                  key={index}
                  className="sample-review-btn"
                  onClick={() => setActiveTab("demo")}
                  title={review}
                >
                  <span className="sample-preview">{review.substring(0, 60)}...</span>
                  <span className="sample-action">Analyze →</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === "info" && (
          <div className="tab-pane info-tab">
            <h2>How Our AI Sentiment Analysis Works</h2>

            <div className="info-section">
              <h3>🔍 Keyword Analysis</h3>
              <p>
                Our AI uses 60+ carefully curated keywords to detect positive and negative
                sentiment in reviews:
              </p>
              <ul>
                <li>
                  <strong>Positive Keywords:</strong> excellent, amazing, love, great, perfect,
                  wonderful, etc.
                </li>
                <li>
                  <strong>Negative Keywords:</strong> terrible, awful, waste, broken, poor,
                  disappointing, etc.
                </li>
              </ul>
            </div>

            <div className="info-section">
              <h3>🚫 Negation Handling</h3>
              <p>
                The AI understands negation patterns to avoid misclassification. For example:
              </p>
              <ul>
                <li>"Not good" → NEGATIVE (not positive)</li>
                <li>"Not bad" → POSITIVE (negation reversal)</li>
                <li>"Never disappointing" → POSITIVE</li>
              </ul>
            </div>

            <div className="info-section">
              <h3>⚡ Intensifiers</h3>
              <p>
                Recognizes intensifiers to measure sentiment strength:
              </p>
              <ul>
                <li>Very, extremely, absolutely, incredibly, so, quite, rather</li>
                <li>"Very good" gets higher confidence than just "good"</li>
              </ul>
            </div>

            <div className="info-section">
              <h3>📊 Output</h3>
              <p>Each analysis returns:</p>
              <ul>
                <li>
                  <strong>Sentiment:</strong> POSITIVE, NEGATIVE, or NEUTRAL
                </li>
                <li>
                  <strong>Confidence:</strong> 0-100% based on keyword density
                </li>
                <li>
                  <strong>Keyword Counts:</strong> Number of positive and negative keywords
                </li>
                <li>
                  <strong>Explanation:</strong> Brief reasoning for the classification
                </li>
              </ul>
            </div>

            <div className="info-section highlight">
              <h3>💡 Use Cases</h3>
              <ul>
                <li>Automatically moderate product reviews</li>
                <li>Identify trending sentiment across reviews</li>
                <li>Detect fake or suspicious reviews</li>
                <li>Generate review summaries by sentiment</li>
                <li>Alert sellers to negative feedback</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ReviewAnalysisPage;
