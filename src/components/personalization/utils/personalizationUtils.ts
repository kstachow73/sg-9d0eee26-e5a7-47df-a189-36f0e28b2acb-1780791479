
import { Resource } from "../types";

/**
 * Generates a personalized call-to-action message based on the user's primary concern
 * 
 * @param primaryConcern - The primary concern selected by the user
 * @returns A personalized message for the call-to-action
 */
export const generatePersonalizedCTA = (primaryConcern: string | undefined): string => {
  switch (primaryConcern) {
    case "depression":
      return "Take the first step toward feeling better";
    case "anxiety":
      return "Start your journey to a calmer mind";
    case "identity":
      return "Begin your authentic journey with support";
    case "relationships":
      return "Build healthier connections with expert guidance";
    default:
      return "Schedule a consultation to learn more";
  }
};

/**
 * Sorts resources by relevance based on the user's selected tags and location
 * 
 * @param resources - Array of resources to sort
 * @param selectedTags - Tags selected by the user through the questionnaire
 * @param isMichigan - Whether the user is located in Michigan
 * @returns Sorted array of resources by relevance
 */
export const sortResourcesByRelevance = (
  resources: Resource[],
  selectedTags: string[],
  isMichigan: boolean
): Resource[] => {
  // Create a map to store the relevance score for each resource
  const relevanceScores: Record<string, number> = {};
  
  // Calculate relevance score for each resource
  resources.forEach(resource => {
    // Count matching tags
    const matchingTags = resource.tags.filter(tag => selectedTags.includes(tag));
    
    // Base score is the number of matching tags
    let score = matchingTags.length;
    
    // Boost score for Michigan resources if user is in Michigan
    if (isMichigan && resource.tags.some(tag => 
      tag === "michigan" || tag === "grand-blanc" || tag === "local"
    )) {
      score += 2; // Higher priority for local resources
    }
    
    relevanceScores[resource.id] = score;
  });
  
  // Sort resources by relevance score (descending)
  return [...resources].sort((a, b) => {
    return (relevanceScores[b.id] || 0) - (relevanceScores[a.id] || 0);
  });
};

/**
 * Deduplicates an array of tags
 * 
 * @param tags - Array of tags that may contain duplicates
 * @returns Array with duplicates removed
 */
export const deduplicateTags = (tags: string[]): string[] => {
  return [...new Set(tags)];
};

/**
 * Calculates the relevance percentage of a resource based on matching tags
 * 
 * @param resourceTags - Tags associated with the resource
 * @param selectedTags - Tags selected by the user
 * @returns Percentage of relevance (0-100)
 */
export const calculateRelevancePercentage = (
  resourceTags: string[],
  selectedTags: string[]
): number => {
  if (selectedTags.length === 0) return 0;
  
  const matchingTags = resourceTags.filter(tag => selectedTags.includes(tag));
  return Math.round((matchingTags.length / selectedTags.length) * 100);
};
