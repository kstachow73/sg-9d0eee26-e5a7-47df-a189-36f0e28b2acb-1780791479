
import React from "react";
import dynamic from "next/dynamic";
import { Resource } from "../types";

// Dynamically import ResourceCard for better code splitting
const ResourceCard = dynamic(() => import("./ResourceCard"), {
  loading: () => <ResourceCardSkeleton />,
  ssr: true
});

interface ResourcesGridProps {
  resources: Resource[];
}

function ResourceCardSkeleton() {
  return (
    <div className="h-full rounded-lg border border-gray-200 p-6 animate-pulse">
      <div className="w-12 h-12 bg-gray-200 rounded-full mb-4"></div>
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6 mb-4"></div>
      <div className="mt-auto pt-4 border-t border-gray-100">
        <div className="h-10 bg-gray-200 rounded w-full"></div>
      </div>
    </div>
  );
}

export default function ResourcesGrid({ resources }: ResourcesGridProps) {
  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8"
      role="region"
      aria-label="Personalized resources"
    >
      {resources.map((resource, index) => (
        <ResourceCard 
          key={resource.id} 
          resource={resource} 
          index={index} 
        />
      ))}
    </div>
  );
}
