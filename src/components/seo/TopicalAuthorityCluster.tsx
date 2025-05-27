
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ClusterContent {
  id: string;
  title: string;
  slug: string;
  category: string;
  keywords: string[];
  searchVolume: number;
  difficulty: number;
  intent: "informational" | "commercial" | "transactional";
  relatedTopics: string[];
}

interface TopicalCluster {
  pillarPage: {
    title: string;
    slug: string;
    description: string;
  };
  clusterContent: ClusterContent[];
  semanticKeywords: string[];
  entityRelationships: string[];
}

interface TopicalAuthorityClusterProps {
  cluster: TopicalCluster;
  currentPage?: string;
}

export default function TopicalAuthorityCluster({ cluster, currentPage }: TopicalAuthorityClusterProps) {
  const [visibleContent, setVisibleContent] = useState<ClusterContent[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const filtered = selectedCategory === "all" 
      ? cluster.clusterContent 
      : cluster.clusterContent.filter(content => content.category === selectedCategory);
    
    setVisibleContent(filtered.sort((a, b) => b.searchVolume - a.searchVolume));
  }, [selectedCategory, cluster.clusterContent]);

  const categories = Array.from(new Set(cluster.clusterContent.map(content => content.category)));

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty < 30) return "bg-green-100 text-green-800";
    if (difficulty < 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getIntentColor = (intent: string) => {
    switch (intent) {
      case "informational": return "bg-blue-100 text-blue-800";
      case "commercial": return "bg-purple-100 text-purple-800";
      case "transactional": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      {/* Pillar Page Section */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">
            Pillar Content: {cluster.pillarPage.title}
          </CardTitle>
          <p className="text-sage-600">{cluster.pillarPage.description}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {cluster.semanticKeywords.map((keyword, index) => (
              <Badge key={index} variant="outline" className="text-sage-700 border-sage-300">
                {keyword}
              </Badge>
            ))}
          </div>
          <Link 
            href={`/${cluster.pillarPage.slug}`}
            className="inline-flex items-center px-4 py-2 bg-sage-600 text-white rounded-md hover:bg-sage-700 transition-colors"
          >
            View Pillar Page
          </Link>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-3 py-1 rounded-full text-sm transition-colors ${
            selectedCategory === "all" 
              ? "bg-sage-600 text-white" 
              : "bg-sage-100 text-sage-700 hover:bg-sage-200"
          }`}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              selectedCategory === category 
                ? "bg-sage-600 text-white" 
                : "bg-sage-100 text-sage-700 hover:bg-sage-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Cluster Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleContent.map((content) => (
          <Card 
            key={content.id} 
            className={`border transition-all hover:shadow-md ${
              currentPage === content.slug ? "border-sage-400 bg-sage-50" : "border-sage-200"
            }`}
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-sage-800 line-clamp-2">
                {content.title}
              </CardTitle>
              <div className="flex flex-wrap gap-1">
                <Badge className={getDifficultyColor(content.difficulty)}>
                  Difficulty: {content.difficulty}
                </Badge>
                <Badge className={getIntentColor(content.intent)}>
                  {content.intent}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-sage-600 mb-1">Search Volume: {content.searchVolume.toLocaleString()}</p>
                  <p className="text-sm text-sage-600">Category: {content.category}</p>
                </div>
                
                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Target Keywords:</p>
                  <div className="flex flex-wrap gap-1">
                    {content.keywords.slice(0, 3).map((keyword, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                    {content.keywords.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{content.keywords.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-sage-700 mb-1">Related Topics:</p>
                  <div className="flex flex-wrap gap-1">
                    {content.relatedTopics.slice(0, 2).map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Link 
                  href={`/${content.slug}`}
                  className="inline-flex items-center text-sm text-sage-600 hover:text-sage-800 transition-colors"
                >
                  Read Article →
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Entity Relationships */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Entity Relationships</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {cluster.entityRelationships.map((entity, index) => (
              <Badge key={index} variant="outline" className="text-sage-700 border-sage-300">
                {entity}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
