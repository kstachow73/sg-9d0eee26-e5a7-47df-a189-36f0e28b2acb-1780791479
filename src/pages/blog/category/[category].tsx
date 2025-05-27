
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Search, BookOpen } from "lucide-react";
import Link from "next/link";
import BlogPost from "@/components/blog/BlogPost";
import BlogFilter from "@/components/blog/BlogFilter";
import BlogCategoryLinks from "@/components/blog/BlogCategoryLinks";
import Head from "next/head";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { BlogPost as BlogPostType } from "@/types/schema";

// Sample blog post data - in a real app, this would come from a CMS or API
const allBlogPosts: BlogPostType[] = [
  {
    id: "1",
    title: "Understanding and Managing Seasonal Depression in Michigan",
    content: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
    excerpt: "Learn about the unique challenges of seasonal affective disorder (SAD) in Michigan and effective strategies for managing symptoms.",
    slug: "managing-seasonal-depression-michigan",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date().toISOString(),
    readingTime: "6 min",
    category: "Depression",
    tags: ["depression", "michigan", "seasonal", "mental-health"],
    viewCount: 245,
    likeCount: 18,
    commentCount: 5,
    isFeatured: true
  },
  {
    id: "2",
    title: "5 Evidence-Based Techniques for Managing Anxiety",
    content: "Discover practical, research-backed strategies to reduce anxiety symptoms and regain control of your thoughts and emotions.",
    excerpt: "Discover practical, research-backed strategies to reduce anxiety symptoms and regain control of your thoughts and emotions.",
    slug: "evidence-based-anxiety-techniques",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: "8 min",
    category: "Anxiety",
    tags: ["anxiety", "coping-skills", "mental-health", "therapy-tips"],
    viewCount: 187,
    likeCount: 12,
    commentCount: 3
  },
  {
    id: "3",
    title: "Supporting Your Transgender Child: A Guide for Parents",
    content: "Practical advice and resources for parents looking to provide a supportive environment for their transgender or gender-questioning child.",
    excerpt: "Practical advice and resources for parents looking to provide a supportive environment for their transgender or gender-questioning child.",
    slug: "supporting-transgender-child-guide",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: "10 min",
    category: "Gender Identity",
    tags: ["transgender", "parenting", "support", "gender", "lgbtq"],
    viewCount: 156,
    likeCount: 24,
    commentCount: 7
  },
  {
    id: "4",
    title: "Navigating Major Life Transitions: A Mental Health Perspective",
    content: "How to maintain your mental health during significant life changes like career shifts, moves, relationship changes, or other major transitions.",
    excerpt: "How to maintain your mental health during significant life changes like career shifts, moves, relationship changes, or other major transitions.",
    slug: "navigating-life-transitions",
    image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: "7 min",
    category: "Life Transitions",
    tags: ["transitions", "change", "stress", "coping-skills"],
    viewCount: 132,
    likeCount: 15,
    commentCount: 4
  },
  {
    id: "5",
    title: "Michigan Winter Mental Health Guide: Thriving During the Cold Months",
    content: "Practical strategies for maintaining mental wellness during Michigan's challenging winter season, with local resources and activities.",
    excerpt: "Practical strategies for maintaining mental wellness during Michigan's challenging winter season, with local resources and activities.",
    slug: "michigan-winter-mental-health-guide",
    image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: "9 min",
    category: "Self-Care",
    tags: ["michigan", "winter", "mental-health", "self-care", "seasonal"],
    viewCount: 178,
    likeCount: 22,
    commentCount: 6
  },
  {
    id: "6",
    title: "Mindfulness Techniques for Daily Life in Michigan",
    content: "Learn how to incorporate mindfulness practices into your daily routine to reduce stress and increase well-being, with Michigan-specific applications.",
    excerpt: "Learn how to incorporate mindfulness practices into your daily routine to reduce stress and increase well-being, with Michigan-specific applications.",
    slug: "mindfulness-techniques-daily-life",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "MSW, LMSW, Therapist"
    },
    date: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
    readingTime: "7 min",
    category: "Mindfulness",
    tags: ["mindfulness", "meditation", "stress-reduction", "michigan", "daily-practice"],
    viewCount: 145,
    likeCount: 19,
    commentCount: 5
  }
];

// Get all unique categories and tags for filtering
const allCategories = Array.from(new Set(allBlogPosts.map(post => post.category)));
const allTags = Array.from(new Set(allBlogPosts.flatMap(post => post.tags)));

export default function CategoryPage() {
  const router = useRouter();
  const { category } = router.query;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState({
    search: "",
    category: "all",
    tags: [] as string[],
    sortBy: "latest"
  });
  
  // Format the category for display (capitalize, replace hyphens with spaces)
  const formattedCategory = typeof category === "string" 
    ? category
        .split("-")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "";
  
  // Filter posts by the current category
  const categoryPosts = typeof category === "string"
    ? allBlogPosts.filter(post => 
        post.category.toLowerCase() === formattedCategory.toLowerCase() ||
        post.category.toLowerCase().replace(/\s+/g, "-") === category.toLowerCase()
      )
    : [];
  
  // Apply additional filters (search, tags, sort)
  const filteredPosts = categoryPosts
    .filter(post => {
      if (!activeFilters.search) return true;
      
      return (
        post.title.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(activeFilters.search.toLowerCase()))
      );
    })
    .filter(post => {
      if (activeFilters.tags.length === 0) return true;
      
      return activeFilters.tags.some(tag => post.tags.includes(tag));
    })
    .sort((a, b) => {
      if (activeFilters.sortBy === "latest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else if (activeFilters.sortBy === "oldest") {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (activeFilters.sortBy === "popular") {
        return (b.viewCount || 0) - (a.viewCount || 0);
      }
      return 0;
    });
  
  const handleFilterChange = (filters: {
    search: string;
    category: string;
    tags: string[];
    sortBy: string;
  }) => {
    setActiveFilters(filters);
  };
  
  // If the category doesn't exist or the page is still loading, show a loading state
  if (!category) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <p className="text-center text-gray-500">Loading category...</p>
          </div>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <Head>
        <title>{formattedCategory} Articles | A Healthier You Counseling Center</title>
        <meta name="description" content={`Browse our collection of articles about ${formattedCategory.toLowerCase()} to support your mental health journey.`} />
        <meta property="og:title" content={`${formattedCategory} Articles | A Healthier You Counseling Center`} />
        <meta property="og:description" content={`Browse our collection of articles about ${formattedCategory.toLowerCase()} to support your mental health journey.`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://ahycc.com/blog/category/${category}`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={`${formattedCategory} Articles | A Healthier You Counseling Center`} />
        <meta name="twitter:description" content={`Browse our collection of articles about ${formattedCategory.toLowerCase()} to support your mental health journey.`} />
        <meta name="keywords" content={`${formattedCategory.toLowerCase()}, mental health, therapy, counseling, michigan, grand blanc`} />
      </Head>
      
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8">
              <Button 
                asChild 
                variant="ghost" 
                className="mb-6"
              >
                <Link href="/blog" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to All Articles
                </Link>
              </Button>
              
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-800 px-3 py-1 rounded-full mb-4">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-sm font-medium">Category</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {formattedCategory} Articles
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Browse our collection of articles about {formattedCategory.toLowerCase()} to support your mental health journey.
                </p>
                
                <div className="relative max-w-xl mx-auto mt-8">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    type="search"
                    placeholder={`Search ${formattedCategory} articles...`}
                    className="pl-10 h-12 rounded-full border-sage-200"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      handleFilterChange({
                        ...activeFilters,
                        search: e.target.value
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              <aside className="md:w-1/3 space-y-6">
                <BlogFilter 
                  categories={allCategories}
                  tags={allTags}
                  onFilterChange={handleFilterChange}
                />
                
                <BlogCategoryLinks />
              </aside>
              
              <main className="md:w-2/3">
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {filteredPosts.length} {filteredPosts.length === 1 ? "Article" : "Articles"}
                    </h2>
                  </div>
                  
                  {filteredPosts.length > 0 ? (
                    <div className="space-y-6">
                      {filteredPosts.map((post) => (
                        <BlogPost key={post.id} post={post} />
                      ))}
                    </div>
                  ) : (
                    <Card className="bg-gray-50 border-dashed">
                      <CardContent className="p-8 text-center">
                        <p className="text-gray-600 mb-4">No articles found in this category with the current filters.</p>
                        <Button 
                          variant="outline" 
                          onClick={() => {
                            setSearchQuery("");
                            setActiveFilters({
                              search: "",
                              category: "all",
                              tags: [],
                              sortBy: "latest"
                            });
                          }}
                        >
                          Clear Filters
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </main>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
