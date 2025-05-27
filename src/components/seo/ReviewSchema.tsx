
import React from "react";
import { RatingData, PersonReferenceData } from "@/types/schema";

interface Review {
  author: string;
  rating: number;
  reviewBody?: string;
  datePublished?: string;
}

interface ReviewSchemaProps {
  reviews: Review[];
}

export default function ReviewSchema({ reviews }: ReviewSchemaProps) {
  // Create the schema markup for reviews
  const reviewsSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "A Healthier You Counseling Center",
    review: reviews.map((review) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: review.author
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: review.rating,
        bestRating: 5
      },
      reviewBody: review.reviewBody,
      datePublished: review.datePublished
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
    />
  );
}
