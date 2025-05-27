
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { BookOpen, Brain, Heart, Users, Sparkles, Clock } from "lucide-react";

interface CategoryLink {
  name: string;
  slug: string;
  icon: React.ReactNode;
  description: string;
  count: number;
}

export default function BlogCategoryLinks() {
  const categories: CategoryLink[] = [
    {
      name: "Depression & Anxiety",
      slug: "depression-anxiety",
      icon: <Brain className="h-5 w-5 text-sage-600" />,
      description: "Evidence-based strategies for managing symptoms and finding relief",
      count: 12
    },
    {
      name: "Self-Care",
      slug: "self-care",
      icon: <Heart className="h-5 w-5 text-sage-600" />,
      description: "Practical approaches to maintaining mental wellness",
      count: 8
    },
    {
      name: "Relationships",
      slug: "relationships",
      icon: <Users className="h-5 w-5 text-sage-600" />,
      description: "Building healthier connections with others",
      count: 6
    },
    {
      name: "Gender & Identity",
      slug: "gender-identity",
      icon: <Sparkles className="h-5 w-5 text-sage-600" />,
      description: "Resources for gender-affirming care and support",
      count: 5
    },
    {
      name: "Life Transitions",
      slug: "life-transitions",
      icon: <Clock className="h-5 w-5 text-sage-600" />,
      description: "Navigating major life changes with resilience",
      count: 7
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-sage-600" />
          Blog Categories
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {categories.map((category) => (
            <Link 
              key={category.slug} 
              href={`/blog/category/${category.slug}`}
              className="block"
            >
              <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-sage-50 transition-colors">
                <div className="bg-sage-100 p-2 rounded-full">
                  {category.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-medium text-gray-900">{category.name}</h3>
                    <Badge variant="outline" className="text-xs">
                      {category.count} articles
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-100">
          <Button asChild variant="outline" className="w-full">
            <Link href="/blog">
              View All Categories
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
