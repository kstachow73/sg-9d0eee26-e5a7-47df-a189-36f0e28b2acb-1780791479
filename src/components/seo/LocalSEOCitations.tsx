
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin, Phone, Mail, Clock, Star } from "lucide-react";

interface Citation {
  id: string;
  platform: string;
  url: string;
  status: "claimed" | "unclaimed" | "pending" | "verified";
  nap: {
    name: string;
    address: string;
    phone: string;
  };
  lastUpdated: string;
  domainAuthority: number;
  category: "directory" | "review" | "social" | "industry";
}

interface Review {
  id: string;
  platform: string;
  rating: number;
  text: string;
  author: string;
  date: string;
  response?: string;
}

interface LocalSEOCitationsProps {
  businessInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    hours: string[];
  };
  citations: Citation[];
  reviews: Review[];
}

export default function LocalSEOCitations({ businessInfo, citations, reviews }: LocalSEOCitationsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filteredCitations, setFilteredCitations] = useState<Citation[]>([]);
  const [averageRating, setAverageRating] = useState<number>(0);

  useEffect(() => {
    const filtered = selectedCategory === "all" 
      ? citations 
      : citations.filter(citation => citation.category === selectedCategory);
    
    setFilteredCitations(filtered.sort((a, b) => b.domainAuthority - a.domainAuthority));
  }, [selectedCategory, citations]);

  useEffect(() => {
    if (reviews.length > 0) {
      const avg = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
      setAverageRating(Math.round(avg * 10) / 10);
    }
  }, [reviews]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "bg-green-100 text-green-800";
      case "claimed": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "unclaimed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "directory": return "📁";
      case "review": return "⭐";
      case "social": return "📱";
      case "industry": return "🏥";
      default: return "🔗";
    }
  };

  const generateLocalBusinessSchema = () => {
    return {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": businessInfo.website,
      name: businessInfo.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: businessInfo.address.split(",")[0],
        addressLocality: "Grand Blanc",
        addressRegion: "MI",
        postalCode: "48439",
        addressCountry: "US"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "42.927563",
        longitude: "-83.628977"
      },
      telephone: businessInfo.phone,
      email: businessInfo.email,
      url: businessInfo.website,
      openingHours: businessInfo.hours,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: averageRating,
        reviewCount: reviews.length,
        bestRating: 5,
        worstRating: 1
      },
      review: reviews.slice(0, 5).map(review => ({
        "@type": "Review",
        author: {
          "@type": "Person",
          name: review.author
        },
        datePublished: review.date,
        reviewBody: review.text,
        reviewRating: {
          "@type": "Rating",
          ratingValue: review.rating,
          bestRating: 5,
          worstRating: 1
        }
      })),
      sameAs: citations
        .filter(citation => citation.status === "verified")
        .map(citation => citation.url)
    };
  };

  const categories = Array.from(new Set(citations.map(citation => citation.category)));

  return (
    <div className="space-y-6">
      {/* Business Information Card */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <MapPin className="h-5 w-5" />
            Business Information (NAP)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sage-600" />
                <span className="text-sage-800">{businessInfo.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sage-600" />
                <span className="text-sage-700">{businessInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sage-600" />
                <span className="text-sage-700">{businessInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sage-600" />
                <span className="text-sage-700">{businessInfo.email}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sage-600" />
                <span className="text-sage-700">Business Hours:</span>
              </div>
              <div className="ml-6 space-y-1">
                {businessInfo.hours.map((hour, index) => (
                  <p key={index} className="text-sm text-sage-600">{hour}</p>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reviews Summary */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Star className="h-5 w-5" />
            Reviews & Ratings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 text-yellow-500 fill-current" />
              <span className="text-2xl font-bold text-sage-800">{averageRating}</span>
              <span className="text-sage-600">({reviews.length} reviews)</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.slice(0, 6).map((review) => (
              <div key={review.id} className="p-3 bg-sage-50 rounded-md border border-sage-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 ${
                          i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"
                        }`} 
                      />
                    ))}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {review.platform}
                  </Badge>
                </div>
                <p className="text-sm text-sage-700 line-clamp-3 mb-2">{review.text}</p>
                <div className="flex justify-between items-center text-xs text-sage-600">
                  <span>{review.author}</span>
                  <span>{new Date(review.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Citations Management */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Citation Management</CardTitle>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedCategory === "all" 
                  ? "bg-sage-600 text-white" 
                  : "bg-sage-100 text-sage-700 hover:bg-sage-200"
              }`}
            >
              All ({citations.length})
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedCategory === category 
                    ? "bg-sage-600 text-white" 
                    : "bg-sage-100 text-sage-700 hover:bg-sage-200"
                }`}
              >
                {getCategoryIcon(category)} {category} ({citations.filter(c => c.category === category).length})
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCitations.map((citation) => (
              <div key={citation.id} className="p-4 border border-sage-200 rounded-md">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryIcon(citation.category)}</span>
                    <h4 className="font-medium text-sage-800">{citation.platform}</h4>
                    <Badge className={getStatusColor(citation.status)}>
                      {citation.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">DA: {citation.domainAuthority}</Badge>
                    <Button size="sm" variant="outline" asChild>
                      <a href={citation.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        View
                      </a>
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-sage-700">Name:</p>
                    <p className="text-sage-600">{citation.nap.name}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sage-700">Address:</p>
                    <p className="text-sage-600">{citation.nap.address}</p>
                  </div>
                  <div>
                    <p className="font-medium text-sage-700">Phone:</p>
                    <p className="text-sage-600">{citation.nap.phone}</p>
                  </div>
                </div>
                
                <div className="mt-3 text-xs text-sage-500">
                  Last updated: {new Date(citation.lastUpdated).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Schema Markup */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="text-sage-800">Local Business Schema</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-gray-100 p-4 rounded-md text-xs overflow-x-auto max-h-96">
            {JSON.stringify(generateLocalBusinessSchema(), null, 2)}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
