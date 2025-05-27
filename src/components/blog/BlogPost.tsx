
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Calendar, User, Tag } from "lucide-react";
import { BlogImage } from "@/components/blog/BlogImage";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";

interface BlogPostProps {
  post: {
    slug: string;
    title: string;
    content: string;
    excerpt: string;
    date: string;
    author: {
      name: string;
      image: string;
      bio?: string;
    };
    category: string;
    tags: string[];
    image: string;
    readingTime?: string;
  };
  relatedPosts?: Array<{
    slug: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
  }>;
}

export default function BlogPost({ post, relatedPosts = [] }: BlogPostProps) {
  const [showFullBio, setShowFullBio] = useState(false);
  
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <ErrorBoundary>
      <article className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/blog" className="inline-flex items-center text-sage-600 hover:text-sage-800 mb-6">
          <ChevronLeft size={16} className="mr-1" />
          Back to all articles
        </Link>
        
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-sage-900 mb-4">{post.title}</h1>
          
          <div className="flex flex-wrap items-center text-sage-600 mb-6 gap-4">
            <div className="flex items-center">
              <Calendar size={16} className="mr-1" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>
            
            <div className="flex items-center">
              <User size={16} className="mr-1" />
              <span>{post.author.name}</span>
            </div>
            
            {post.readingTime && (
              <div className="flex items-center">
                <span>{post.readingTime} min read</span>
              </div>
            )}
          </div>
          
          <div className="relative w-full h-[400px] rounded-lg overflow-hidden mb-8">
            <ClientOnlyWithFallback
              fallback={
                <div className="w-full h-full bg-sage-100 flex items-center justify-center">
                  Loading image...
                </div>
              }
            >
              <BlogImage
                src={post.image}
                alt={post.title}
                fill
                priority
                style={{ objectFit: "cover" }}
                className="transition-transform duration-500 hover:scale-105"
              />
            </ClientOnlyWithFallback>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-8">
            <Link href={`/blog/category/${post.category.toLowerCase()}`}>
              <Badge variant="secondary" className="bg-sage-100 hover:bg-sage-200 text-sage-800">
                {post.category}
              </Badge>
            </Link>
            
            {post.tags.map(tag => (
              <Link key={tag} href={`/blog/tag/${tag.toLowerCase()}`}>
                <Badge variant="outline" className="hover:bg-sage-50">
                  <Tag size={12} className="mr-1" />
                  {tag}
                </Badge>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="prose prose-sage max-w-none mb-12" dangerouslySetInnerHTML={{ __html: post.content }} />
        
        <div className="border-t border-sage-200 pt-8 mb-12">
          <div className="flex items-start gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
              <BlogImage
                src={post.author.image}
                alt={post.author.name}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-sage-900">{post.author.name}</h3>
              
              {post.author.bio && (
                <div>
                  <p className="text-sage-600 mt-1">
                    {showFullBio 
                      ? post.author.bio 
                      : `${post.author.bio.substring(0, 150)}${post.author.bio.length > 150 ? '...' : ''}`
                    }
                  </p>
                  
                  {post.author.bio.length > 150 && (
                    <button 
                      onClick={() => setShowFullBio(!showFullBio)}
                      className="text-sage-600 hover:text-sage-800 text-sm mt-1"
                    >
                      {showFullBio ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {relatedPosts.length > 0 && (
          <div className="border-t border-sage-200 pt-8">
            <h2 className="text-2xl font-bold text-sage-900 mb-6">Related Articles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Card key={relatedPost.slug} className="overflow-hidden h-full flex flex-col">
                  <div className="relative h-48 w-full">
                    <BlogImage
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  
                  <CardContent className="flex-grow flex flex-col pt-4">
                    <Badge variant="outline" className="self-start mb-2 bg-sage-50">
                      {relatedPost.category}
                    </Badge>
                    
                    <h3 className="text-lg font-semibold text-sage-900 mb-2 line-clamp-2">
                      <Link href={`/blog/${relatedPost.slug}`} className="hover:text-sage-700">
                        {relatedPost.title}
                      </Link>
                    </h3>
                    
                    <p className="text-sage-600 text-sm mb-4 line-clamp-3">
                      {relatedPost.excerpt}
                    </p>
                    
                    <Link href={`/blog/${relatedPost.slug}`} className="mt-auto">
                      <Button variant="outline" size="sm" className="w-full">
                        Read Article
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </article>
    </ErrorBoundary>
  );
}
