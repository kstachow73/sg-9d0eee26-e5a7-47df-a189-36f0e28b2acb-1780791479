
import { useRouter } from "next/router";
import Layout from "@/components/layout/Layout";
import BlogPost from "@/components/blog/BlogPost";
import { BlogImage } from "@/components/blog/BlogImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { ArticleData } from "@/types/schema";

export default function BlogPostPage() {
  const router = useRouter();
  const { slug } = router.query;
  
  // This would normally come from a CMS or API
  const post = {
    slug: slug as string,
    title: "Understanding Depression: Signs, Symptoms, and Treatment Options",
    content: `
      <p>Depression is more than just feeling sad. It's a complex mental health condition that affects millions of people worldwide. In this article, we'll explore the signs, symptoms, and effective treatment approaches for depression.</p>
      
      <h2>What is Depression?</h2>
      <p>Depression (major depressive disorder) is a common and serious medical illness that negatively affects how you feel, the way you think and how you act. Fortunately, it is also treatable. Depression causes feelings of sadness and/or a loss of interest in activities you once enjoyed. It can lead to a variety of emotional and physical problems and can decrease your ability to function at work and at home.</p>
      
      <h2>Common Signs and Symptoms</h2>
      <ul>
        <li>Persistent sad, anxious, or "empty" mood</li>
        <li>Feelings of hopelessness or pessimism</li>
        <li>Irritability</li>
        <li>Feelings of guilt, worthlessness, or helplessness</li>
        <li>Loss of interest or pleasure in hobbies and activities</li>
        <li>Decreased energy or fatigue</li>
        <li>Moving or talking more slowly</li>
        <li>Feeling restless or having trouble sitting still</li>
        <li>Difficulty concentrating, remembering, or making decisions</li>
        <li>Difficulty sleeping, early-morning awakening, or oversleeping</li>
        <li>Appetite and/or weight changes</li>
        <li>Thoughts of death or suicide, or suicide attempts</li>
        <li>Aches or pains, headaches, cramps, or digestive problems without a clear physical cause and/or that do not ease even with treatment</li>
      </ul>
      
      <h2>Treatment Approaches</h2>
      <p>Depression is among the most treatable of mental disorders. Between 80% and 90% of people with depression eventually respond well to treatment. Almost all patients gain some relief from their symptoms.</p>
      
      <h3>Therapy</h3>
      <p>Psychotherapy, or "talk therapy," is sometimes used alone for treatment of mild depression; for moderate to severe depression, psychotherapy is often used along with antidepressant medications. Cognitive-behavioral therapy (CBT) has been found to be effective in treating depression. CBT is a form of therapy focused on the present and problem-solving. It helps a person recognize distorted thinking and then change behaviors and thinking.</p>
      
      <h3>Medication</h3>
      <p>Antidepressants are medications that treat depression. They may help improve the way your brain uses certain chemicals that control mood or stress. You may need to try several different antidepressant medicines before finding the one that improves your symptoms and has manageable side effects.</p>
      
      <h3>Lifestyle Changes</h3>
      <p>Regular exercise, adequate sleep, engaging in enjoyable activities, and maintaining social connections can all help reduce the symptoms of depression. These lifestyle changes are not a replacement for therapy or medication but can be an important part of an overall treatment plan.</p>
      
      <h2>When to Seek Help</h2>
      <p>If you have been experiencing some of the symptoms listed above for more than two weeks, please consider reaching out to a mental health professional. Depression is a serious condition, but with proper treatment, you can feel better.</p>
      
      <p>Remember, seeking help is a sign of strength, not weakness. You don't have to face depression alone.</p>
    `,
    excerpt: "Depression is more than just feeling sad. Learn about the signs, symptoms, and effective treatment approaches for depression.",
    date: "2023-11-15",
    author: {
      name: "Kevin B. Stachowiak",
      image: "/portrait-bottom-right-maspdqw7.png",
      bio: "Kevin B. Stachowiak is a Licensed Masters Social Worker (LMSW) specializing in depression, anxiety, and LGBTQ+ affirming care. With over 10 years of experience, Kevin is dedicated to helping clients navigate life's challenges and develop effective coping strategies."
    },
    category: "Depression",
    tags: ["depression", "mental health", "therapy", "treatment"],
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    readingTime: "8"
  };
  
  // Related posts
  const relatedPosts = [
    {
      slug: "managing-anxiety",
      title: "5 Effective Strategies for Managing Anxiety in Daily Life",
      excerpt: "Anxiety can be overwhelming, but there are practical strategies that can help. Discover five effective approaches to manage anxiety.",
      category: "Anxiety",
      image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      slug: "mindfulness-for-depression",
      title: "How Mindfulness Can Help Manage Depression Symptoms",
      excerpt: "Mindfulness practices have been shown to help reduce depression symptoms. Learn how to incorporate mindfulness into your daily routine.",
      category: "Depression",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
      slug: "supporting-loved-ones",
      title: "Supporting a Loved One with Depression: A Guide",
      excerpt: "When someone you care about is struggling with depression, knowing how to support them can make a difference. Here's how you can help.",
      category: "Mental Health",
      image: "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
  ];
  
  // Schema data for SEO
  const articleSchema: ArticleData = {
    "@type": "Article",
    headline: post.title,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author.name
    },
    publisher: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center",
      logo: {
        "@type": "ImageObject",
        url: "https://ahycc.com/logo.png"
      }
    },
    description: post.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://ahycc.com/blog/${post.slug}`
    },
    url: `https://ahycc.com/blog/${post.slug}`
  };

  return (
    <Layout>
      <Head>
        <title>{post.title} | A Healthier You Counseling Center</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:type" content="article" />
        <meta property="og:article:published_time" content={post.date} />
        <meta property="og:article:author" content={post.author.name} />
        <meta property="og:article:section" content={post.category} />
        {post.tags.map(tag => (
          <meta key={tag} property="og:article:tag" content={tag} />
        ))}
      </Head>
      
      <SchemaMarkup type="Article" data={articleSchema} />
      
      <BlogPost post={post} relatedPosts={relatedPosts} />
    </Layout>
  );
}
