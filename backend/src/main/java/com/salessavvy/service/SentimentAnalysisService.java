package com.salessavvy.service;

import com.salessavvy.dto.SentimentAnalysisResponse;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Pattern;

@Service
public class SentimentAnalysisService {

    private static final Set<String> POSITIVE_KEYWORDS = Set.of(
            "excellent", "great", "amazing", "awesome", "fantastic", "wonderful", "perfect",
            "good", "best", "love", "happy", "satisfied", "impressed", "recommend",
            "quality", "reliable", "fast", "efficient", "beautiful", "elegant",
            "professional", "friendly", "helpful", "outstanding", "exceptional",
            "superb", "brilliant", "delighted", "thrilled", "pleased", "ideal"
    );

    private static final Set<String> NEGATIVE_KEYWORDS = Set.of(
            "terrible", "awful", "horrible", "bad", "poor", "disappointing",
            "hate", "worst", "waste", "broken", "defective", "slow", "useless",
            "rude", "unhelpful", "unfriendly", "problem", "issue", "damage",
            "cheap", "low quality", "inefficient", "unreliable", "unimpressed",
            "unsatisfied", "regret", "refund", "return", "complain", "complaint",
            "fail", "failure", "malfunction", "fraud", "scam", "overpriced"
    );

    private static final Set<String> NEGATION_WORDS = Set.of(
            "no", "not", "don't", "doesn't", "didn't", "wouldn't", "won't",
            "can't", "cannot", "never", "neither", "nobody"
    );

    private static final Set<String> INTENSIFIERS = Set.of(
            "very", "extremely", "absolutely", "really", "incredibly", "so", "quite", "rather"
    );

    /**
     * Analyze sentiment of a review text
     * Returns POSITIVE, NEGATIVE, or NEUTRAL
     */
    public SentimentAnalysisResponse analyzeSentiment(String text) {
        if (text == null || text.trim().isEmpty()) {
            return SentimentAnalysisResponse.builder()
                    .sentiment("NEUTRAL")
                    .confidence(1.0)
                    .positiveKeywords(0)
                    .negativeKeywords(0)
                    .explanation("Empty text")
                    .build();
        }

        String textLower = text.toLowerCase();
        String[] sentences = textLower.split("[.!?]");

        int positiveCount = 0;
        int negativeCount = 0;
        int sentencePositive = 0;
        int sentenceNegative = 0;

        for (String sentence : sentences) {
            SentimentScore sentenceScore = analyzeSentenceScore(sentence);
            positiveCount += sentenceScore.positive;
            negativeCount += sentenceScore.negative;

            if (sentenceScore.positive > sentenceScore.negative) {
                sentencePositive++;
            } else if (sentenceScore.negative > sentenceScore.positive) {
                sentenceNegative++;
            }
        }

        // Calculate overall sentiment
        double netScore = positiveCount - negativeCount;
        double totalKeywords = positiveCount + negativeCount;
        double confidence = totalKeywords > 0 ? Math.abs(netScore) / totalKeywords : 0;

        String sentiment;
        if (netScore > 0) {
            sentiment = "POSITIVE";
        } else if (netScore < 0) {
            sentiment = "NEGATIVE";
        } else {
            sentiment = "NEUTRAL";
        }

        return SentimentAnalysisResponse.builder()
                .sentiment(sentiment)
                .confidence(Math.min(confidence, 1.0))
                .positiveKeywords(positiveCount)
                .negativeKeywords(negativeCount)
                .explanation(buildExplanation(sentiment, positiveCount, negativeCount))
                .build();
    }

    /**
     * Analyze sentiment score for a single sentence
     */
    private SentimentScore analyzeSentenceScore(String sentence) {
        String[] words = sentence.split("\\s+|[,;:]");
        int positive = 0;
        int negative = 0;

        for (int i = 0; i < words.length; i++) {
            String word = words[i].replaceAll("[^a-z0-9]", "").trim();

            if (word.isEmpty()) continue;

            // Check for negations in context (previous 1-2 words)
            boolean negated = false;
            if (i > 0) {
                String prevWord = words[i - 1].replaceAll("[^a-z0-9]", "");
                if (NEGATION_WORDS.contains(prevWord)) {
                    negated = true;
                }
            }

            // Check for intensifiers
            boolean intensified = false;
            if (i > 0) {
                String prevWord = words[i - 1].replaceAll("[^a-z0-9]", "");
                if (INTENSIFIERS.contains(prevWord)) {
                    intensified = true;
                }
            }

            if (POSITIVE_KEYWORDS.contains(word)) {
                if (negated) {
                    negative++; // Negated positive becomes negative
                } else {
                    positive += intensified ? 2 : 1;
                }
            } else if (NEGATIVE_KEYWORDS.contains(word)) {
                if (negated) {
                    positive++; // Negated negative becomes positive
                } else {
                    negative += intensified ? 2 : 1;
                }
            }
        }

        return new SentimentScore(positive, negative);
    }

    /**
     * Build human-readable explanation
     */
    private String buildExplanation(String sentiment, int positive, int negative) {
        return switch (sentiment) {
            case "POSITIVE" -> String.format(
                    "Review contains %d positive keywords and %d negative keywords. Overall positive sentiment.",
                    positive, negative
            );
            case "NEGATIVE" -> String.format(
                    "Review contains %d negative keywords and %d positive keywords. Overall negative sentiment.",
                    negative, positive
            );
            default -> String.format(
                    "Review is balanced with %d positive and %d negative keywords. Neutral sentiment.",
                    positive, negative
            );
        };
    }

    /**
     * Helper class to store sentiment score
     */
    private static class SentimentScore {
        int positive;
        int negative;

        SentimentScore(int positive, int negative) {
            this.positive = positive;
            this.negative = negative;
        }
    }
}
