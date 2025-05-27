import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { BlogImage } from "@/components/blog/BlogImage";
import { ClientOnlyWithFallback } from "@/components/ClientOnly";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: {
    name: string;
    image: string;
  };
  category: string;
  tags: string[];
  image: string;
}

export default function BlogPreview() {
  // Sample blog posts for preview
  const blogPosts: BlogPost[] = [
    {
      slug: "understanding-depression",
      title: "Understanding Depression: Signs, Symptoms, and Treatment Options",
      excerpt: "Depression is more than just feeling sad. Learn about the signs, symptoms, and effective treatment approaches for depression.",
      date: "2023-11-15",
      author: {
        name: "Kevin B. Stachowiak",
        image: "/portrait-bottom-right-maspdqw7.png"
      },
      category: "Depression",
      tags: ["depression", "mental health", "therapy", "treatment"],
      image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      slug: "managing-anxiety",
      title: "5 Effective Strategies for Managing Anxiety in Daily Life",
      excerpt: "Anxiety can be overwhelming, but there are practical strategies that can help. Discover five effective approaches to manage anxiety.",
      date: "2023-10-22",
      author: {
        name: "Kevin B. Stachowiak",
        image: "/portrait-bottom-right-maspdqw7.png"
      },
      category: "Anxiety",
      tags: ["anxiety", "coping skills", "mental health", "self-care"],
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      slug: "lgbtq-affirming-therapy",
      title: "The Importance of LGBTQ+ Affirming Therapy",
      excerpt: "LGBTQ+ affirming therapy creates a safe space for individuals to explore their identity. Learn why this approach matters.",
      date: "2023-09-18",
      author: {
        name: "Kevin B. Stachowiak",
        image: "/portrait-bottom-right-maspdqw7.png"
      },
      category: "LGBTQ+",
      tags: ["lgbtq", "affirming therapy", "mental health", "identity"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];

  return (
    <section className="py-16 bg-sage-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-sage-900 mb-4">Latest Insights & Resources</h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Explore articles on mental health, therapy approaches, and self-care strategies to support your well-being journey.
          </p>
        </div>

        <ErrorBoundary>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="overflow-hidden h-full flex flex-col">
                <div className="relative h-48 w-full">
                  <BlogImage
                    src={post.image}
                    alt={post.title}
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center mb-2">
                    <Badge variant="outline" className="bg-sage-100 text-sage-800 hover:bg-sage-200">
                      {post.category}
                    </Badge>
                    <ClientOnlyWithFallback fallback={<span className="text-sm text-sage-500">Loading...</span>}>
                      <span className="text-sm text-sage-500">{new Date(post.date).toLocaleDateString()}</span>
                    </ClientOnlyWithFallback>
                  </div>
                  <CardTitle className="text-xl text-sage-900 line-clamp-2">
                    <Link href={`/blog/${post.slug}`} className="hover:text-sage-700 transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-4 flex-grow">
                  <CardDescription className="text-sage-600 line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
                <CardFooter className="pt-0 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden mr-2">
                      <Image
                        src={post.author.image}
                        alt={post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-sm text-sage-700">{post.author.name}</span>
                  </div>
                  <Link href={`/blog/${post.slug}`} className="text-sm text-sage-600 hover:text-sage-800">
                    Read more →
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </ErrorBoundary>

        <div className="text-center mt-12">
          <Link href="/blog">
            <Button variant="outline" className="bg-white hover:bg-sage-50 border-sage-200 text-sage-800">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}