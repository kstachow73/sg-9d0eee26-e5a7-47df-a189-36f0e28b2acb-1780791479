
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User } from "lucide-react";
import LazyImage from "@/components/performance/LazyImage";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  coverImage: string;
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar?: string;
  };
  categories: string[];
}

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  const { title, excerpt, slug, coverImage, date, readTime, author, categories } = post;
  
  return (
    <Card className={`overflow-hidden transition-all duration-300 hover:shadow-md ${featured ? "md:flex" : ""}`}>
      <div className={`${featured ? "md:w-2/5" : ""}`}>
        <Link href={`/blog/${slug}`}>
          <div className="relative h-48 w-full overflow-hidden">
            <LazyImage
              src={coverImage}
              alt={title}
              width={featured ? 600 : 400}
              height={300}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </Link>
      </div>
      
      <div className={`${featured ? "md:w-3/5" : ""}`}>
        <CardHeader>
          <div className="flex flex-wrap gap-2 mb-2">
            {categories.map((category) => (
              <Badge key={category} variant="outline" className="bg-sage-50 text-sage-700 hover:bg-sage-100">
                {category}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-xl md:text-2xl">
            <Link href={`/blog/${slug}`} className="hover:text-sage-600 transition-colors">
              {title}
            </Link>
          </CardTitle>
          <CardDescription className="flex items-center gap-4 text-sm">
            <span className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {date}
            </span>
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {readTime}
            </span>
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <p className="text-gray-600 line-clamp-3">{excerpt}</p>
        </CardContent>
        
        <CardFooter className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex items-center">
              {author.avatar ? (
                <div className="h-8 w-8 rounded-full overflow-hidden mr-2">
                  <LazyImage
                    src={author.avatar}
                    alt={author.name}
                    width={32}
                    height={32}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <User className="h-5 w-5 mr-2 text-gray-400" />
              )}
              <span className="text-sm font-medium">{author.name}</span>
            </div>
          </div>
          
          <Link
            href={`/blog/${slug}`}
            className="text-sage-600 hover:text-sage-700 text-sm font-medium transition-colors"
          >
            Read More
          </Link>
        </CardFooter>
      </div>
    </Card>
  );
}
