
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, BookOpen, Search, Calendar, Tag } from "lucide-react";
import Link from "next/link";
import BlogPost from "@/components/blog/BlogPost";
import BlogFilter from "@/components/blog/BlogFilter";
import BlogCategoryLinks from "@/components/blog/BlogCategoryLinks";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ArticleData, BlogPost as BlogPostType } from "@/types/schema";
import { Input } from "@/components/ui/input";

// Sample blog post data for demonstration
const blogPosts: BlogPostType[] = [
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
  }
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const schemaData: ArticleData = {
    "@type": "Article",
    headline: "Mental Health Insights - A Healthier You Counseling Center Blog",
    description: "Evidence-based articles on mental health, therapy approaches, and wellness strategies from A Healthier You Counseling Center in Grand Blanc, Michigan.",
    image: "https://ahycc.com/images/blog-header.jpg",
    datePublished: new Date().toISOString(),
    url: "https://ahycc.com/blog",
    author: {
      "@type": "Person",
      name: "Kevin B. Stachowiak",
      url: "https://ahycc.com/about"
    },
    publisher: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      logo: {
        "@type": "ImageObject",
        url: "https://ahycc.com/logo.png"
      }
    }
  };

  const filteredPosts = searchQuery 
    ? blogPosts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : blogPosts;

  return (
    <Layout>
      <SchemaMarkup type="Article" data={schemaData} />
      
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-sage-100 text-sage-800 px-3 py-1 rounded-full mb-4">
                <BookOpen className="h-4 w-4" />
                <span className="text-sm font-medium">Mental Health Blog</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Mental Health Insights & Resources
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Evidence-based articles, practical tips, and expert guidance for your mental health journey.
              </p>
              
              <div className="relative max-w-xl mx-auto mt-8">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="search"
                  placeholder="Search articles by topic, keyword, or category..."
                  className="pl-10 h-12 rounded-full border-sage-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8">
              <aside className="md:w-1/3 space-y-6">
                <BlogCategoryLinks />
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-sage-600" />
                      Popular Topics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {["depression", "anxiety", "self-care", "mindfulness", "relationships", 
                        "therapy-tips", "mental-health", "michigan", "gender", "parenting", 
                        "stress", "coping-skills", "trauma", "healing"].map((tag) => (
                        <Link key={tag} href={`/blog/tag/${tag}`}>
                          <Badge 
                            variant="outline"
                            className="cursor-pointer hover:bg-sage-50 border-sage-200"
                          >
                            #{tag}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Tag className="h-5 w-5 text-sage-600" />
                      Subscribe
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Get the latest mental health insights delivered to your inbox.
                    </p>
                    <Input 
                      type="email" 
                      placeholder="Your email address" 
                      className="mb-3" 
                    />
                    <Button className="w-full bg-sage-600 hover:bg-sage-700">
                      Subscribe
                    </Button>
                  </CardContent>
                </Card>
              </aside>
              
              <main className="md:w-2/3">
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {searchQuery ? `Search Results (${filteredPosts.length})` : "Latest Articles"}
                    </h2>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="text-xs">
                        Latest
                      </Button>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Popular
                      </Button>
                    </div>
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
                        <p className="text-gray-600 mb-4">No articles found matching "{searchQuery}"</p>
                        <Button 
                          variant="outline" 
                          onClick={() => setSearchQuery("")}
                        >
                          Clear Search
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                  
                  {!searchQuery && (
                    <div className="flex justify-center mt-8">
                      <Button variant="outline">
                        Load More Articles
                      </Button>
                    </div>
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
