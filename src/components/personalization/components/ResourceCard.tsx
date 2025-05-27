
import React, { memo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Resource } from "../types";

interface ResourceCardProps {
  resource: Resource;
  index: number;
}

const ResourceCard = memo(function ResourceCard({ resource, index }: ResourceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="h-full"
      data-testid={`resource-card-${resource.id}`}
    >
      <Card className="h-full border-sage-200 hover:shadow-md transition-shadow duration-300">
        <CardContent className="p-6 flex flex-col h-full">
          <div className="bg-sage-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4" aria-hidden="true">
            {resource.icon}
          </div>
          <h4 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h4>
          <p className="text-gray-600 mb-auto">{resource.description}</p>
          <div className="mt-4 pt-4 border-t border-sage-100">
            <Button 
              asChild 
              variant="outline" 
              className="w-full border-sage-400 text-sage-700 hover:bg-sage-50 focus:ring-2 focus:ring-sage-500 focus:ring-opacity-50"
            >
              <Link href={resource.link} aria-label={`View ${resource.title} resource`}>
                View Resource
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

export default ResourceCard;
