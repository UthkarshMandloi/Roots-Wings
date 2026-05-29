import { interestCards } from "@/lib/mock-data";

export type RecommendationInput = {
  selectedInterests?: string[];
  savedCategories?: string[];
  completedChallenges?: string[];
  engagedTags?: string[];
};

export function getRecommendations(input: RecommendationInput = {}) {
  const weights = new Map<string, number>();

  for (const tag of input.selectedInterests ?? []) weights.set(tag.toLowerCase(), 3);
  for (const tag of input.engagedTags ?? []) weights.set(tag.toLowerCase(), (weights.get(tag.toLowerCase()) ?? 0) + 2);
  for (const category of input.savedCategories ?? []) weights.set(category.toLowerCase(), 1.5);

  return interestCards
    .map((card) => {
      const score =
        card.tags.reduce((sum, tag) => sum + (weights.get(tag.toLowerCase()) ?? 0), 0) +
        (weights.get(card.category.toLowerCase()) ?? 0) +
        (card.progress > 50 ? 0.8 : 1.2);

      return {
        ...card,
        score,
        reason:
          score > 4
            ? "Strong match with your current curiosity signals"
            : card.category === "Hidden World"
              ? "A hidden world that stretches your imagination"
              : "A useful adjacent possibility to sample"
      };
    })
    .sort((a, b) => b.score - a.score);
}
