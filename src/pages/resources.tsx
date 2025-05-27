
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Book, Video, Link as LinkIcon, Brain, HeartPulse, Sparkles } from "lucide-react";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function Resources() {
  const resources = [
    {
      id: "anxiety",
      title: "Coping Skills for Anxiety and Stress",
      description: "Practical techniques you can use to manage anxiety and stress in your daily life.",
      content: `
        <h3>Understanding Anxiety</h3>
        <p>Anxiety is your body's natural response to stress. It's a feeling of fear or apprehension about what's to come. While it's normal to feel anxious at times, excessive anxiety can interfere with daily activities.</p>
        
        <h3>Practical Coping Techniques</h3>
        <ul>
          <li><strong>Deep Breathing:</strong> Breathe in slowly through your nose for 4 counts, hold for 1 count, and exhale through your mouth for 6 counts. Repeat 5-10 times.</li>
          <li><strong>Progressive Muscle Relaxation:</strong> Tense and then release each muscle group in your body, starting from your toes and working up to your head.</li>
          <li><strong>Grounding Techniques:</strong> Use the 5-4-3-2-1 technique: acknowledge 5 things you see, 4 things you can touch, 3 things you hear, 2 things you smell, and 1 thing you taste.</li>
          <li><strong>Mindfulness Meditation:</strong> Focus on the present moment without judgment. Start with just 5 minutes daily.</li>
          <li><strong>Physical Activity:</strong> Regular exercise can help reduce anxiety by releasing endorphins and improving sleep quality.</li>
        </ul>
        
        <h3>When to Seek Professional Help</h3>
        <p>If anxiety is significantly impacting your daily life, relationships, or work, it may be time to speak with a mental health professional. Therapy can provide personalized strategies and support.</p>
      `,
      icon: <Brain className="h-8 w-8 text-sage-600" />,
      type: "Guide"
    },
    {
      id: "depression",
      title: "Understanding Depression",
      description: "Learn about depression, its symptoms, and evidence-based approaches to managing and overcoming it.",
      content: `
        <h3>What is Depression?</h3>
        <p>Depression is more than just feeling sad. It's a persistent mood disorder that causes feelings of sadness, loss of interest, and can interfere with daily functioning.</p>
        
        <h3>Common Symptoms</h3>
        <ul>
          <li>Persistent sad, anxious, or "empty" mood</li>
          <li>Loss of interest in activities once enjoyed</li>
          <li>Decreased energy or fatigue</li>
          <li>Difficulty sleeping or oversleeping</li>
          <li>Changes in appetite or weight</li>
          <li>Difficulty concentrating or making decisions</li>
          <li>Feelings of worthlessness or excessive guilt</li>
          <li>Thoughts of death or suicide</li>
        </ul>
        
        <h3>Evidence-Based Approaches</h3>
        <ul>
          <li><strong>Cognitive Behavioral Therapy (CBT):</strong> Helps identify and change negative thought patterns.</li>
          <li><strong>Behavioral Activation:</strong> Focuses on increasing engagement in positive activities.</li>
          <li><strong>Mindfulness-Based Cognitive Therapy:</strong> Combines mindfulness practices with cognitive therapy.</li>
          <li><strong>Regular Physical Activity:</strong> Even moderate exercise can help alleviate symptoms.</li>
          <li><strong>Social Connection:</strong> Maintaining relationships and social support is crucial.</li>
        </ul>
        
        <h3>Self-Care Strategies</h3>
        <p>Establish a routine, set small achievable goals, practice self-compassion, and maintain healthy sleep habits. Remember that recovery is possible with the right support and treatment.</p>
      `,
      icon: <HeartPulse className="h-8 w-8 text-sage-600" />,
      type: "Article"
    },
    {
      id: "mindfulness",
      title: "Mindfulness Practices for Daily Life",
      description: "Simple mindfulness exercises you can incorporate into your daily routine to reduce stress and increase well-being.",
      content: `
        <h3>What is Mindfulness?</h3>
        <p>Mindfulness is the practice of purposely focusing your attention on the present moment—and accepting it without judgment. It's about being fully engaged with whatever you're doing at the moment.</p>
        
        <h3>Benefits of Mindfulness</h3>
        <ul>
          <li>Reduced stress and anxiety</li>
          <li>Improved focus and concentration</li>
          <li>Better emotional regulation</li>
          <li>Enhanced self-awareness</li>
          <li>Improved sleep quality</li>
          <li>Greater overall well-being</li>
        </ul>
        
        <h3>Simple Daily Practices</h3>
        <ul>
          <li><strong>Mindful Breathing:</strong> Take 5 minutes to focus solely on your breath. Notice the sensation of air entering and leaving your body.</li>
          <li><strong>Mindful Eating:</strong> Pay full attention to the experience of eating. Notice colors, smells, textures, flavors, and even sounds of your food.</li>
          <li><strong>Body Scan:</strong> Lying down, bring awareness to each part of your body sequentially from toes to head, noticing sensations without judgment.</li>
          <li><strong>Mindful Walking:</strong> Focus on the sensation of walking—the feeling of your feet touching the ground, the rhythm of your breath, and the feeling of air on your skin.</li>
          <li><strong>Three-Minute Breathing Space:</strong> Take one minute to observe your thoughts, one minute to focus on your breath, and one minute to extend awareness to your body as a whole.</li>
        </ul>
        
        <h3>Getting Started</h3>
        <p>Start with just 5 minutes daily and gradually increase. Consistency is more important than duration. Remember, mindfulness is a skill that improves with practice.</p>
      `,
      icon: <Sparkles className="h-8 w-8 text-sage-600" />,
      type: "Guide"
    },
    {
      id: "self-care",
      title: "Self-Care Assessment Worksheet",
      description: "Evaluate your current self-care practices and identify areas for improvement to support your mental health journey.",
      content: `
        <h3>What is Self-Care?</h3>
        <p>Self-care involves taking deliberate actions to care for your physical, mental, and emotional health. It's not selfish—it's necessary for well-being and effective functioning.</p>
        
        <h3>Self-Care Assessment</h3>
        <p>Rate yourself on a scale of 1 (rarely) to 5 (frequently) in each area:</p>
        
        <h4>Physical Self-Care</h4>
        <ul>
          <li>I eat regular, nutritious meals</li>
          <li>I get adequate sleep (7-9 hours)</li>
          <li>I exercise regularly</li>
          <li>I take time off when sick</li>
          <li>I attend preventive medical appointments</li>
        </ul>
        
        <h4>Emotional Self-Care</h4>
        <ul>
          <li>I make time for activities that bring me joy</li>
          <li>I acknowledge and express my feelings</li>
          <li>I practice self-compassion</li>
          <li>I set boundaries with others</li>
          <li>I engage in stress-reduction activities</li>
        </ul>
        
        <h4>Social Self-Care</h4>
        <ul>
          <li>I spend time with people who support me</li>
          <li>I maintain meaningful connections</li>
          <li>I ask for help when needed</li>
          <li>I balance social time and alone time</li>
        </ul>
        
        <h4>Spiritual Self-Care</h4>
        <ul>
          <li>I make time for reflection</li>
          <li>I engage in practices that provide meaning</li>
          <li>I spend time in nature</li>
          <li>I feel connected to something larger than myself</li>
        </ul>
        
        <h3>Creating Your Self-Care Plan</h3>
        <p>Identify areas with lower scores and choose 2-3 specific actions to incorporate into your routine. Start small and be consistent. Review and adjust your plan regularly.</p>
      `,
      icon: <FileText className="h-8 w-8 text-sage-600" />,
      type: "Worksheet"
    },
    {
      id: "relationships",
      title: "Building Healthy Relationships",
      description: "Strategies for developing and maintaining supportive, balanced relationships in your life.",
      content: `
        <h3>Characteristics of Healthy Relationships</h3>
        <p>Healthy relationships are built on mutual respect, trust, honesty, support, and good communication. They enhance rather than diminish your well-being.</p>
        
        <h3>Communication Skills</h3>
        <ul>
          <li><strong>Active Listening:</strong> Focus fully on the speaker, acknowledge their message, and respond thoughtfully.</li>
          <li><strong>"I" Statements:</strong> Express feelings using "I feel..." rather than "You make me feel..." to avoid blame.</li>
          <li><strong>Assertiveness:</strong> Express your needs clearly while respecting others' boundaries.</li>
          <li><strong>Conflict Resolution:</strong> Address issues directly but respectfully, focusing on the problem rather than attacking the person.</li>
        </ul>
        
        <h3>Setting Healthy Boundaries</h3>
        <p>Boundaries define where you end and others begin. They protect your physical and emotional well-being.</p>
        <ul>
          <li>Identify your limits—physical, emotional, and time boundaries</li>
          <li>Communicate boundaries clearly and directly</li>
          <li>Be consistent in enforcing boundaries</li>
          <li>Respect others' boundaries as well</li>
        </ul>
        
        <h3>Nurturing Relationships</h3>
        <ul>
          <li>Make quality time a priority</li>
          <li>Show appreciation and gratitude</li>
          <li>Support each other's goals and growth</li>
          <li>Maintain your own identity and interests</li>
          <li>Seek help when needed—relationship counseling can be beneficial</li>
        </ul>
        
        <h3>Recognizing Unhealthy Patterns</h3>
        <p>Be aware of warning signs like controlling behavior, disrespect, dishonesty, or patterns that leave you feeling consistently drained or diminished.</p>
      `,
      icon: <Video className="h-8 w-8 text-sage-600" />,
      type: "Guide"
    },
    {
      id: "reading-list",
      title: "Recommended Reading List",
      description: "Books on mental health, personal growth, and healing that I often recommend to clients.",
      content: `
        <h3>Understanding Mental Health</h3>
        <ul>
          <li><strong>"The Body Keeps the Score"</strong> by Bessel van der Kolk - A groundbreaking approach to trauma, revealing how it reshapes both body and brain.</li>
          <li><strong>"Feeling Good"</strong> by David D. Burns - The classic guide to managing depression through cognitive techniques.</li>
          <li><strong>"The Anxiety and Phobia Workbook"</strong> by Edmund J. Bourne - Practical, step-by-step guidance for managing anxiety.</li>
        </ul>
        
        <h3>Mindfulness and Emotional Regulation</h3>
        <ul>
          <li><strong>"Full Catastrophe Living"</strong> by Jon Kabat-Zinn - A comprehensive guide to using mindfulness to cope with stress, pain, and illness.</li>
          <li><strong>"The Mindful Way Through Depression"</strong> by Mark Williams, John Teasdale, Zindel Segal, and Jon Kabat-Zinn - How mindfulness can break the cycle of depression.</li>
          <li><strong>"Emotional Intelligence"</strong> by Daniel Goleman - Understanding the crucial role of emotional awareness in well-being.</li>
        </ul>
        
        <h3>Relationships and Communication</h3>
        <ul>
          <li><strong>"Nonviolent Communication"</strong> by Marshall B. Rosenberg - A revolutionary approach to speaking and listening with compassion.</li>
          <li><strong>"Attached"</strong> by Amir Levine and Rachel Heller - How understanding attachment styles can improve relationships.</li>
          <li><strong>"The Seven Principles for Making Marriage Work"</strong> by John Gottman - Research-based principles for building strong relationships.</li>
        </ul>
        
        <h3>Personal Growth and Healing</h3>
        <ul>
          <li><strong>"Man's Search for Meaning"</strong> by Viktor E. Frankl - A powerful exploration of finding purpose even in the most difficult circumstances.</li>
          <li><strong>"Self-Compassion"</strong> by Kristin Neff - The proven power of being kind to yourself.</li>
          <li><strong>"Daring Greatly"</strong> by Brené Brown - How the courage to be vulnerable transforms how we live, love, parent, and lead.</li>
        </ul>
        
        <p>These books are meant to supplement therapy, not replace it. We can discuss which might be most helpful for your specific situation during our sessions.</p>
      `,
      icon: <Book className="h-8 w-8 text-sage-600" />,
      type: "List"
    }
  ];

  const links = [
    {
      title: "National Institute of Mental Health (NIMH)",
      url: "https://www.nimh.nih.gov",
      description: "The lead federal agency for research on mental disorders, providing reliable information about mental health conditions and treatments."
    },
    {
      title: "Anxiety and Depression Association of America (ADAA)",
      url: "https://adaa.org",
      description: "Provides resources for understanding and managing anxiety, depression, and related disorders."
    },
    {
      title: "Mental Health America",
      url: "https://www.mhanational.org",
      description: "Offers screening tools, educational resources, and information about finding help for mental health concerns."
    }
  ];

  return (
    <Layout>
      <div className="bg-sage-50 py-12">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Helpful Resources</h1>
            <p className="text-xl text-gray-600">
              Educational materials to support your mental health journey between sessions.
            </p>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Free Resources</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} id={resource.id} className="border-sage-200 hover:shadow-md transition-shadow duration-300 scroll-mt-20">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="mb-2">{resource.icon}</div>
                    <span className="text-sm font-medium text-sage-600 bg-sage-50 px-2 py-1 rounded">
                      {resource.type}
                    </span>
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{resource.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-6">
                    {resource.description}
                  </CardDescription>
                  <Button 
                    variant="outline" 
                    className="w-full border-sage-300 text-sage-700 hover:bg-sage-50"
                    onClick={() => {
                      document.getElementById(`${resource.id}-content`)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Access Resource
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {resources.map((resource, index) => (
        <section key={index} id={`${resource.id}-content`} className={`py-16 ${index % 2 === 0 ? 'bg-white' : 'bg-sage-50'} scroll-mt-20`}>
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center mb-6">
                {resource.icon}
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 ml-3">{resource.title}</h2>
              </div>
              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: resource.content }}
              />
              <div className="mt-8 flex justify-between items-center">
                <Button 
                  variant="outline" 
                  className="border-sage-300 text-sage-700 hover:bg-sage-50"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Back to Resources
                </Button>
                <div>
                  <AppointmentWidget />
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Helpful Links</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {links.map((link, index) => (
              <Card key={index} className="border-sage-200">
                <CardHeader className="pb-2">
                  <div className="flex items-center mb-2">
                    <LinkIcon className="h-5 w-5 text-sage-600 mr-2" />
                    <CardTitle className="text-lg font-semibold text-gray-900">{link.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4">
                    {link.description}
                  </CardDescription>
                  <Button asChild variant="link" className="text-sage-600 p-0">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      Visit Website
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Need Personalized Support?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            While these resources can be helpful, they're not a substitute for professional therapy. 
            If you're struggling with mental health challenges, I'm here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <AppointmentWidget />
            <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px]">
              <Link href="/#contact">
                Contact Me
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
