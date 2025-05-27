
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, X } from "lucide-react";

interface BlogFilterProps {
  categories: string[];
  tags: string[];
  onFilterChange: (filters: {
    search: string;
    category: string;
    tags: string[];
    sortBy: string;
  }) => void;
}

export default function BlogFilter({ categories, tags, onFilterChange }: BlogFilterProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("latest");
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    updateFilters(e.target.value, category, selectedTags, sortBy);
  };
  
  const handleCategoryChange = (value: string) => {
    setCategory(value);
    updateFilters(search, value, selectedTags, sortBy);
  };
  
  const handleTagToggle = (tag: string) => {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(updatedTags);
    updateFilters(search, category, updatedTags, sortBy);
  };
  
  const handleSortChange = (value: string) => {
    setSortBy(value);
    updateFilters(search, category, selectedTags, value);
  };
  
  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setSelectedTags([]);
    setSortBy("latest");
    updateFilters("", "all", [], "latest");
  };
  
  const updateFilters = (
    searchValue: string,
    categoryValue: string,
    tagsValue: string[],
    sortValue: string
  ) => {
    onFilterChange({
      search: searchValue,
      category: categoryValue,
      tags: tagsValue,
      sortBy: sortValue
    });
  };
  
  const hasActiveFilters = search || category !== "all" || selectedTags.length > 0 || sortBy !== "latest";
  
  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search articles..."
          value={search}
          onChange={handleSearchChange}
          className="pl-10"
        />
      </div>
      
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-2">Categories</h3>
          <Tabs value={category} onValueChange={handleCategoryChange} className="w-full">
            <TabsList className="w-full justify-start flex-wrap h-auto bg-transparent p-0 space-x-2 space-y-2">
              <TabsTrigger 
                value="all" 
                className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-sage-100 data-[state=active]:text-sage-900 data-[state=active]:shadow-none ${category === 'all' ? 'bg-sage-100 text-sage-900' : 'bg-gray-100 text-gray-700'}`}
              >
                All
              </TabsTrigger>
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-sage-100 data-[state=active]:text-sage-900 data-[state=active]:shadow-none ${category === cat ? 'bg-sage-100 text-sage-900' : 'bg-gray-100 text-gray-700'}`}
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge 
                key={tag}
                variant="outline"
                className={`cursor-pointer hover:bg-gray-100 ${
                  selectedTags.includes(tag) 
                    ? 'bg-sage-100 text-sage-900 border-sage-300' 
                    : 'bg-white'
                }`}
                onClick={() => handleTagToggle(tag)}
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-2">Sort By</h3>
          <Tabs value={sortBy} onValueChange={handleSortChange} className="w-full">
            <TabsList className="w-full justify-start bg-transparent p-0 space-x-2">
              <TabsTrigger 
                value="latest" 
                className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-sage-100 data-[state=active]:text-sage-900 data-[state=active]:shadow-none ${sortBy === 'latest' ? 'bg-sage-100 text-sage-900' : 'bg-gray-100 text-gray-700'}`}
              >
                Latest
              </TabsTrigger>
              <TabsTrigger 
                value="popular" 
                className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-sage-100 data-[state=active]:text-sage-900 data-[state=active]:shadow-none ${sortBy === 'popular' ? 'bg-sage-100 text-sage-900' : 'bg-gray-100 text-gray-700'}`}
              >
                Most Popular
              </TabsTrigger>
              <TabsTrigger 
                value="oldest" 
                className={`rounded-full px-4 py-1.5 h-auto data-[state=active]:bg-sage-100 data-[state=active]:text-sage-900 data-[state=active]:shadow-none ${sortBy === 'oldest' ? 'bg-sage-100 text-sage-900' : 'bg-gray-100 text-gray-700'}`}
              >
                Oldest
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      
      {hasActiveFilters && (
        <div className="flex justify-between items-center pt-2 border-t">
          <div className="text-sm text-gray-500">
            Active filters
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearFilters}
            className="h-8 px-2 text-gray-500"
          >
            <X className="h-4 w-4 mr-1" />
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
