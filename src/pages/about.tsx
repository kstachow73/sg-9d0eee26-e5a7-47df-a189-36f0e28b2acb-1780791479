
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { PersonData } from "@/types/schema";

export default function AboutPage() {
  // Enhanced schema markup for E-E-A-T
  const therapistSchema: PersonData = {
    "@type": "Person",
    name: "Kevin B. Stachowiak",
    jobTitle: "Licensed Masters Social Worker (LMSW)",
    description: "Licensed mental health therapist specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
    image: "/portrait-bottom-right-maspdqw7.png",
    url: "https://ahycc.com/about",
    sameAs: [
      "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567",
      "https://www.google.com/maps/place/10751+S+Saginaw+St+Suite+L,+Grand+Blanc,+MI+48439"
    ],
    worksFor: {
      "@type": "Organization",
      name: "A Healthier You Counseling Center, PLLC",
      url: "https://ahycc.com"
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S Saginaw St, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI",
      postalCode: "48439",
      addressCountry: "US"
    },
    telephone: "+18662272708",
    email: "kevin@ahycc.com",
    hasCredential: [
      "MSW - Master of Social Work",
      "LMSW - Licensed Masters Social Worker"
    ],
    knowsAbout: [
      "Depression Therapy",
      "Anxiety Treatment", 
      "LGBTQ+ Affirming Care",
      "Cognitive Behavioral Therapy",
      "Mindfulness-Based Therapy",
      "Gender-Affirming Care",
      "Mental Health Counseling"
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "University of Michigan School of Social Work"
    }
  };

  return (
    <Layout>
      <Head>
        <title>About Kevin B. Stachowiak, LMSW | Therapist in Grand Blanc, MI | A Healthier You Counseling</title>
        <meta name="description" content="Meet Kevin B. Stachowiak, Licensed Masters Social Worker providing compassionate mental health therapy in Grand Blanc, MI. Specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta name="keywords" content="therapist Grand Blanc MI, mental health counselor near me, LMSW Michigan, depression therapy, anxiety treatment, LGBTQ+ affirming therapist" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="About Kevin B. Stachowiak, LMSW | Therapist in Grand Blanc, MI" />
        <meta property="og:description" content="Licensed Masters Social Worker providing compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta property="og:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        <meta property="og:url" content="https://ahycc.com/about" />
        <meta property="og:type" content="profile" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Kevin B. Stachowiak, LMSW | Therapist in Grand Blanc, MI" />
        <meta name="twitter:description" content="Licensed Masters Social Worker providing compassionate mental health therapy specializing in depression, anxiety, and LGBTQ+ affirming care." />
        <meta name="twitter:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://ahycc.com/about" />
        
        {/* Author and publisher meta tags for E-E-A-T */}
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <link rel="author" href="https://ahycc.com/about" />
        <link rel="publisher" href="https://ahycc.com" />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* Preload critical resources */}
        <link rel="preload" as="image" href="/portrait-bottom-right-maspdqw7.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      {/* Schema markup for SEO and E-E-A-T */}
      <SchemaMarkup type="Person" data={therapistSchema} />
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">My Therapeutic Approach</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn about how I work with clients and what you can expect from our therapeutic relationship.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">A Collaborative, Strengths-Based Approach</h2>
              <p className="text-lg text-gray-700 mb-4">
                I believe that effective therapy begins with a strong therapeutic relationship built on trust, empathy, and mutual respect. My approach is collaborative and strengths-based, recognizing that you are the expert on your own life while I bring expertise in therapeutic techniques and processes.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Rather than focusing solely on problems or pathology, I help you identify and build upon your existing strengths and resources. Together, we'll work to develop new skills and perspectives that support your goals for healing and growth.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                I view therapy as a partnership where we work together to understand your challenges, identify patterns that may be holding you back, and develop practical strategies for positive change. My role is to provide guidance, support, and evidence-based tools while respecting your autonomy and unique life experiences.
              </p>
            </div>
            <div className="flex flex-col items-center">
              {/* Circular portrait with border */}
              <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-sage-100 shadow-lg mb-6 relative">
                <Image
                  src="/portrait-bottom-right-maspdqw7.png"
                  alt="Kevin B. Stachowiak, MSW, LMSW - Licensed Masters Social Worker in Grand Blanc, Michigan"
                  fill
                  sizes="(max-width: 768px) 100vw, 288px"
                  className="object-cover object-center"
                  priority
                />
              </div>
              
              <div className="bg-sage-50 p-6 rounded-lg text-center max-w-md">
                <h3 className="text-xl font-semibold mb-1">Kevin B. Stachowiak, MSW, LMSW</h3>
                <p className="text-gray-600">Licensed Masters Social Worker</p>
                <p className="text-sm text-gray-500 mt-2">Grand Blanc, Michigan</p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Therapeutic Methods I Use</h2>
                <p className="text-lg text-gray-700 mb-6">
                  I draw from several evidence-based approaches, tailoring my methods to meet your specific needs and goals. Some of the primary therapeutic approaches I integrate include:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Cognitive Behavioral Therapy (CBT)</h3>
                    <p className="text-gray-700">
                      CBT helps identify and change negative thought patterns that influence emotions and behaviors. This approach is particularly effective for depression, anxiety, and stress management, providing practical tools to challenge unhelpful thoughts and develop healthier perspectives.
                    </p>
                  </div>
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Mindfulness-Based Approaches</h3>
                    <p className="text-gray-700">
                      Mindfulness techniques help develop awareness of thoughts, feelings, and sensations without judgment. These practices enhance emotional regulation, reduce stress, and increase self-awareness, creating space between triggers and reactions.
                    </p>
                  </div>
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Solution-Focused Brief Therapy</h3>
                    <p className="text-gray-700">
                      This approach focuses on solutions rather than problems, identifying what's working and building on those strengths. It's goal-oriented and emphasizes creating concrete, meaningful change in the present and future rather than analyzing the past.
                    </p>
                  </div>
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Motivational Interviewing</h3>
                    <p className="text-gray-700">
                      This collaborative method helps explore and resolve ambivalence about change. It's particularly helpful when you know you need to make changes but feel uncertain or conflicted about moving forward.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-16">
            <Card className="border-sage-200 bg-gradient-to-r from-sage-50 to-white">
              <CardContent className="p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center">My Commitment to Diversity and Inclusion</h2>
                <p className="text-lg text-gray-700 mb-4">
                  I believe that everyone deserves access to quality mental health care in an environment where they feel safe, respected, and understood. I'm committed to creating a therapeutic space that welcomes individuals of all backgrounds, cultures, faiths, abilities, and identities.
                </p>
                <p className="text-lg text-gray-700 mb-4">
                  My practice is affirming of LGBTQ+ individuals, and I have additional training in providing gender-affirming care. I recognize that each person's experience is unique, and I approach therapy with cultural humility, ongoing education, and a commitment to understanding your specific needs and perspectives.
                </p>
                <p className="text-lg text-gray-700">
                  Whether you're seeking support for anxiety, depression, relationship issues, or other concerns, you'll find a judgment-free space where your whole self is welcomed and affirmed.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">What You Can Expect in Therapy</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The First Session</h3>
                  <p className="text-gray-700 mb-4">
                    Our initial session focuses on getting to know each other and understanding what brings you to therapy. I'll ask questions about your current challenges, history, and goals. This helps us develop a clear picture of your needs and how we might work together.
                  </p>
                  <p className="text-gray-700">
                    This is also your opportunity to ask questions and determine if my approach feels right for you. Building a comfortable therapeutic relationship is essential for effective therapy.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Ongoing Sessions</h3>
                  <p className="text-gray-700 mb-4">
                    Regular sessions typically last 50 minutes and are scheduled weekly or biweekly, depending on your needs. Each session builds on our previous work together, addressing immediate concerns while working toward your longer-term goals.
                  </p>
                  <p className="text-gray-700">
                    I may suggest exercises or practices to try between sessions, as the work you do outside our sessions is often just as important as the time we spend together.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Therapeutic Journey</h3>
                  <p className="text-gray-700 mb-4">
                    Therapy is a process that unfolds over time. Some changes may happen quickly, while others require more sustained work. We'll regularly review your progress and adjust our approach as needed.
                  </p>
                  <p className="text-gray-700">
                    My goal is to help you develop the insights and skills you need to navigate life's challenges independently. As you progress, we may reduce the frequency of sessions and eventually conclude therapy when you feel ready.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <Card className="border-sage-200 bg-sage-50">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="md:w-1/3 flex justify-center">
                    {/* Circular portrait */}
                    <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg relative">
                      <Image
                        src="/portrait-bottom-right-maspdqw7.png"
                        alt="Kevin B. Stachowiak, MSW, LMSW - Professional headshot"
                        fill
                        sizes="(max-width: 768px) 100vw, 192px"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">My Professional Background</h2>
                    <p className="text-lg text-gray-700 mb-4">
                      As a Licensed Masters Social Worker (LMSW), I've received specialized training in mental health treatment with a focus on depression and anxiety. My education and clinical experience have equipped me with the knowledge and skills to provide effective, evidence-based therapy.
                    </p>
                    <p className="text-lg text-gray-700">
                      I'm committed to ongoing professional development and regularly participate in continuing education to stay current with the latest research and therapeutic approaches, including additional training in gender-affirming care. This ensures I can offer you the most effective strategies for addressing your unique concerns.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white p-8 rounded-lg border border-sage-200 max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Take the First Step?</h3>
            <p className="text-lg text-gray-700 mb-6">
              I'm here to support you on your journey toward healing and growth. Reaching out for help is a sign of strength, not weakness. If my approach resonates with you, I invite you to schedule a consultation so we can discuss how I might help with your specific situation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px] text-white" aria-label="Contact Kevin B. Stachowiak for therapy consultation">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
          
          {/* E-E-A-T Authority Footer */}
          <div className="mt-12 pt-8 border-t border-sage-200 text-center">
            <p className="text-sm text-gray-600">
              <strong>Reviewed by Kevin B. Stachowiak, MSW, LMSW</strong><br />
              Licensed Masters Social Worker | A Healthier You Counseling Center, PLLC<br />
              10751 S Saginaw St, Suite L, Grand Blanc, MI 48439 | (866) 227-2708
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
