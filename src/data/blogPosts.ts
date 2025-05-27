export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  published_at: string;
  author: {
    name: string;
    bio: string;
    image: string;
  };
  category: string;
  tags: string[];
  featured_image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Understanding Depression: Signs, Symptoms, and When to Seek Help",
    slug: "understanding-depression-signs-symptoms-when-to-seek-help",
    excerpt: "Depression affects millions of people worldwide, yet it's often misunderstood. Learn to recognize the signs, understand the symptoms, and discover when it's time to reach out for professional support.",
    published_at: "2024-01-15T10:00:00Z",
    author: {
      name: "Kevin B. Stachowiak, LMSW",
      bio: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
      image: "/portrait-bottom-right-maspdqw7.png"
    },
    category: "Mental Health",
    tags: ["Depression", "Mental Health", "Therapy", "Signs and Symptoms"],
    featured_image: "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    content: `
      <article>
        <h2>Understanding Depression: More Than Just Feeling Sad</h2>
        
        <p>Depression is one of the most common mental health conditions, affecting over 280 million people worldwide according to the World Health Organization. Yet despite its prevalence, depression is often misunderstood, stigmatized, or dismissed as simply "feeling sad."</p>
        
        <h3>What Is Depression?</h3>
        <p>Clinical depression, also known as major depressive disorder, is a persistent mood disorder that significantly impacts how you feel, think, and handle daily activities. Unlike temporary sadness or grief, depression involves prolonged periods of low mood that interfere with your ability to function normally.</p>
        
        <h3>Common Signs and Symptoms</h3>
        <p>Depression manifests differently for each person, but common symptoms include:</p>
        <ul>
          <li><strong>Persistent sadness or emptiness:</strong> Feeling down, hopeless, or emotionally numb most of the day</li>
          <li><strong>Loss of interest:</strong> No longer enjoying activities you once found pleasurable</li>
          <li><strong>Fatigue and low energy:</strong> Feeling tired even after rest, or lacking motivation for daily tasks</li>
          <li><strong>Sleep disturbances:</strong> Insomnia, early morning awakening, or sleeping too much</li>
          <li><strong>Appetite changes:</strong> Significant weight loss or gain unrelated to dieting</li>
          <li><strong>Difficulty concentrating:</strong> Trouble focusing, making decisions, or remembering things</li>
          <li><strong>Feelings of worthlessness:</strong> Excessive guilt, self-blame, or feelings of inadequacy</li>
          <li><strong>Physical symptoms:</strong> Headaches, digestive issues, or unexplained aches and pains</li>
        </ul>
        
        <h3>When to Seek Professional Help</h3>
        <p>If you're experiencing several of these symptoms for more than two weeks, or if they're significantly impacting your daily life, relationships, or work, it's time to reach out for professional support. Depression is highly treatable, and seeking help is a sign of strength, not weakness.</p>
        
        <h3>Treatment Options</h3>
        <p>Effective treatments for depression include:</p>
        <ul>
          <li><strong>Psychotherapy:</strong> Cognitive Behavioral Therapy (CBT), Interpersonal Therapy, and other evidence-based approaches</li>
          <li><strong>Medication:</strong> Antidepressants can be helpful when prescribed and monitored by a qualified healthcare provider</li>
          <li><strong>Lifestyle changes:</strong> Regular exercise, healthy sleep habits, and stress management techniques</li>
          <li><strong>Support systems:</strong> Building connections with family, friends, or support groups</li>
        </ul>
        
        <h3>Moving Forward</h3>
        <p>Remember that recovery from depression is possible. With the right support, treatment, and self-care strategies, you can regain your sense of well-being and find joy in life again. If you're struggling, please don't hesitate to reach out for help.</p>
        
        <p><em>If you're experiencing thoughts of self-harm or suicide, please contact the 988 Suicide & Crisis Lifeline by calling or texting 988, or reach out to your local emergency services immediately.</em></p>
      </article>
    `
  },
  {
    id: "2",
    title: "Managing Anxiety in Daily Life: Practical Coping Strategies That Work",
    slug: "managing-anxiety-daily-life-practical-coping-strategies",
    excerpt: "Anxiety doesn't have to control your life. Discover evidence-based techniques and practical strategies you can use anywhere to manage anxiety symptoms and regain your sense of calm.",
    published_at: "2024-01-22T14:30:00Z",
    author: {
      name: "Kevin B. Stachowiak, LMSW",
      bio: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
      image: "/portrait-bottom-right-maspdqw7.png"
    },
    category: "Mental Health",
    tags: ["Anxiety", "Coping Strategies", "Mental Health", "Self-Care"],
    featured_image: "https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    content: `
      <article>
        <h2>Understanding Anxiety: Your Body's Natural Alarm System</h2>
        
        <p>Anxiety is your body's natural response to perceived threats or stressful situations. While some anxiety is normal and even helpful, excessive anxiety can interfere with daily life, relationships, and overall well-being.</p>
        
        <h3>Common Types of Anxiety</h3>
        <p>Anxiety can manifest in various forms:</p>
        <ul>
          <li><strong>Generalized Anxiety:</strong> Persistent worry about everyday situations</li>
          <li><strong>Social Anxiety:</strong> Fear of social situations or being judged by others</li>
          <li><strong>Panic Attacks:</strong> Sudden, intense episodes of fear with physical symptoms</li>
          <li><strong>Specific Phobias:</strong> Intense fear of particular objects or situations</li>
        </ul>
        
        <h3>Immediate Coping Strategies</h3>
        <p>When anxiety strikes, these techniques can provide quick relief:</p>
        
        <h4>1. Deep Breathing Exercises</h4>
        <p>Try the 4-7-8 technique:</p>
        <ul>
          <li>Inhale through your nose for 4 counts</li>
          <li>Hold your breath for 7 counts</li>
          <li>Exhale through your mouth for 8 counts</li>
          <li>Repeat 3-4 times</li>
        </ul>
        
        <h4>2. Grounding Techniques</h4>
        <p>Use the 5-4-3-2-1 method to anchor yourself in the present:</p>
        <ul>
          <li>5 things you can see</li>
          <li>4 things you can touch</li>
          <li>3 things you can hear</li>
          <li>2 things you can smell</li>
          <li>1 thing you can taste</li>
        </ul>
        
        <h4>3. Progressive Muscle Relaxation</h4>
        <p>Systematically tense and release muscle groups throughout your body, starting from your toes and working up to your head.</p>
        
        <h3>Long-Term Management Strategies</h3>
        
        <h4>Regular Exercise</h4>
        <p>Physical activity is one of the most effective ways to reduce anxiety. Even a 10-minute walk can help release tension and improve mood.</p>
        
        <h4>Mindfulness and Meditation</h4>
        <p>Regular mindfulness practice helps you observe anxious thoughts without being overwhelmed by them. Start with just 5 minutes daily.</p>
        
        <h4>Healthy Sleep Habits</h4>
        <p>Aim for 7-9 hours of quality sleep. Create a relaxing bedtime routine and limit screen time before bed.</p>
        
        <h4>Limit Caffeine and Alcohol</h4>
        <p>Both substances can worsen anxiety symptoms. Consider reducing or eliminating them from your diet.</p>
        
        <h3>When to Seek Professional Help</h3>
        <p>Consider therapy if anxiety:</p>
        <ul>
          <li>Interferes with work, school, or relationships</li>
          <li>Causes you to avoid important activities</li>
          <li>Leads to panic attacks</li>
          <li>Doesn't improve with self-help strategies</li>
          <li>Includes thoughts of self-harm</li>
        </ul>
        
        <h3>Remember: You're Not Alone</h3>
        <p>Anxiety affects millions of people, and effective treatments are available. With the right strategies and support, you can learn to manage anxiety and live a fulfilling life.</p>
      </article>
    `
  },
  {
    id: "3",
    title: "The Power of LGBTQ+ Affirming Therapy: Creating Safe Spaces for Healing",
    slug: "power-lgbtq-affirming-therapy-creating-safe-spaces-healing",
    excerpt: "LGBTQ+ individuals face unique challenges that require specialized, affirming care. Learn about the importance of LGBTQ+ affirming therapy and how it creates healing spaces for authentic self-expression and growth.",
    published_at: "2024-02-05T11:15:00Z",
    author: {
      name: "Kevin B. Stachowiak, LMSW",
      bio: "Licensed Masters Social Worker specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
      image: "/portrait-bottom-right-maspdqw7.png"
    },
    category: "LGBTQ+ Care",
    tags: ["LGBTQ+", "Affirming Therapy", "Gender Identity", "Mental Health", "Safe Spaces"],
    featured_image: "https://images.unsplash.com/photo-1596075780750-81249df16d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    content: `
      <article>
        <h2>Understanding LGBTQ+ Affirming Therapy</h2>
        
        <p>LGBTQ+ affirming therapy is a therapeutic approach that validates and supports individuals across the spectrum of sexual orientation, gender identity, and gender expression. It recognizes the unique challenges faced by LGBTQ+ individuals and provides specialized care that promotes healing, self-acceptance, and authentic living.</p>
        
        <h3>Why LGBTQ+ Affirming Care Matters</h3>
        <p>LGBTQ+ individuals often face additional stressors that can impact mental health:</p>
        <ul>
          <li><strong>Minority Stress:</strong> Chronic stress from living in a society that may not fully accept LGBTQ+ identities</li>
          <li><strong>Discrimination:</strong> Experiences of prejudice in various settings including work, healthcare, and social environments</li>
          <li><strong>Family Rejection:</strong> Lack of support from family members or loved ones</li>
          <li><strong>Internalized Stigma:</strong> Negative beliefs about one's own identity absorbed from societal messages</li>
          <li><strong>Identity Development:</strong> Navigating the process of understanding and accepting one's sexual orientation or gender identity</li>
        </ul>
        
        <h3>Key Principles of Affirming Therapy</h3>
        
        <h4>1. Validation and Acceptance</h4>
        <p>Affirming therapists validate clients' identities without attempting to change or "fix" them. Your identity is not a problem to be solved.</p>
        
        <h4>2. Cultural Competency</h4>
        <p>Therapists stay informed about LGBTQ+ issues, terminology, and the diverse experiences within the community.</p>
        
        <h4>3. Intersectionality</h4>
        <p>Recognition that individuals may hold multiple identities (race, religion, disability, etc.) that intersect with their LGBTQ+ identity.</p>
        
        <h4>4. Empowerment</h4>
        <p>Focus on building resilience, self-advocacy skills, and connecting with supportive communities.</p>
        
        <h3>Common Areas of Focus in LGBTQ+ Therapy</h3>
        
        <h4>Identity Exploration and Acceptance</h4>
        <p>Working through questions about sexual orientation, gender identity, or expression in a supportive environment.</p>
        
        <h4>Coming Out Support</h4>
        <p>Navigating the process of disclosing your identity to family, friends, or colleagues, including timing and safety considerations.</p>
        
        <h4>Relationship Issues</h4>
        <p>Addressing challenges in romantic relationships, friendships, or family dynamics related to LGBTQ+ identity.</p>
        
        <h4>Gender-Affirming Care</h4>
        <p>For transgender and non-binary individuals, this may include support during transition, letters for medical care, and navigating gender dysphoria.</p>
        
        <h4>Trauma and Discrimination</h4>
        <p>Healing from experiences of rejection, bullying, discrimination, or violence related to LGBTQ+ identity.</p>
        
        <h3>What to Look for in an Affirming Therapist</h3>
        <ul>
          <li>Uses inclusive language and correct pronouns</li>
          <li>Demonstrates knowledge of LGBTQ+ issues and terminology</li>
          <li>Has experience working with LGBTQ+ clients</li>
          <li>Creates a welcoming, non-judgmental environment</li>
          <li>Respects your pace in exploring identity and making decisions</li>
          <li>Understands the impact of minority stress and discrimination</li>
        </ul>
        
        <h3>The Healing Power of Affirmation</h3>
        <p>When LGBTQ+ individuals receive affirming care, they often experience:</p>
        <ul>
          <li>Reduced shame and internalized stigma</li>
          <li>Increased self-acceptance and confidence</li>
          <li>Better coping strategies for discrimination</li>
          <li>Stronger sense of community and belonging</li>
          <li>Improved relationships and communication skills</li>
          <li>Greater resilience and emotional well-being</li>
        </ul>
        
        <h3>Moving Forward with Pride</h3>
        <p>Your identity is valid, your experiences matter, and you deserve compassionate, affirming care. Whether you're questioning, exploring, or fully embracing your LGBTQ+ identity, therapy can provide the support and tools you need to live authentically and thrive.</p>
        
        <p>Remember: seeking therapy is an act of self-care and courage. You deserve to be seen, heard, and supported exactly as you are.</p>
      </article>
    `
  }
];

export default blogPosts;