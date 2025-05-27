
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, X, Filter, Clock, TrendingUp } from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  type: 'page' | 'service' | 'resource' | 'blog';
  url: string;
  description: string;
  tags: string[];
  relevance: number;
}

interface LiveSearchProps {
  onResultSelect?: (result: SearchResult) => void;
  placeholder?: string;
  maxResults?: number;
}

export default function LiveSearch({ 
  onResultSelect, 
  placeholder = "Search...", 
  maxResults = 10 
}: LiveSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [isOpen, setIsOpen] = useState(false);

  // Mock search data - in a real app, this would come from an API or search service
  const searchData = useMemo(() => [
    {
      id: '1',
      title: 'Depression & Anxiety Therapy',
      type: 'service' as const,
      url: '/services/depression-anxiety',
      description: 'Professional therapy for depression and anxiety disorders',
      tags: ['depression', 'anxiety', 'therapy', 'mental health'],
      relevance: 0
    },
    {
      id: '2',
      title: 'LGBTQ+ Affirming Care',
      type: 'service' as const,
      url: '/services/transgender-care',
      description: 'Supportive therapy for LGBTQ+ individuals',
      tags: ['lgbtq', 'transgender', 'affirming', 'identity'],
      relevance: 0
    },
    {
      id: '3',
      title: 'Telehealth Sessions',
      type: 'service' as const,
      url: '/telehealth',
      description: 'Secure online therapy sessions from home',
      tags: ['telehealth', 'online', 'remote', 'video'],
      relevance: 0
    },
    {
      id: '4',
      title: 'Mental Health Resources',
      type: 'resource' as const,
      url: '/resources',
      description: 'Helpful resources for mental health and wellness',
      tags: ['resources', 'help', 'support', 'wellness'],
      relevance: 0
    },
    {
      id: '5',
      title: 'About Kevin Stachowiak',
      type: 'page' as const,
      url: '/about',
      description: 'Learn about your therapist and approach to care',
      tags: ['about', 'therapist', 'credentials', 'experience'],
      relevance: 0
    },
    {
      id: '6',
      title: 'Insurance & Fees',
      type: 'page' as const,
      url: '/insurance-fees',
      description: 'Information about insurance coverage and therapy costs',
      tags: ['insurance', 'fees', 'cost', 'payment'],
      relevance: 0
    }
  ], []);

  const calculateRelevance = useCallback((item: SearchResult, searchQuery: string): number => {
    const query = searchQuery.toLowerCase();
    let score = 0;

    // Title match (highest weight)
    if (item.title.toLowerCase().includes(query)) {
      score += 10;
    }

    // Description match
    if (item.description.toLowerCase().includes(query)) {
      score += 5;
    }

    // Tag matches
    item.tags.forEach(tag => {
      if (tag.toLowerCase().includes(query)) {
        score += 3;
      }
    });

    // Exact matches get bonus points
    if (item.title.toLowerCase() === query) {
      score += 20;
    }

    return score;
  }, []);

  const performSearch = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const filtered = searchData
        .map(item => ({
          ...item,
          relevance: calculateRelevance(item, searchQuery)
        }))
        .filter(item => item.relevance > 0)
        .sort((a, b) => b.relevance - a.relevance)
        .slice(0, maxResults);

      if (selectedFilter !== 'all') {
        const typeFiltered = filtered.filter(item => item.type === selectedFilter);
        setResults(typeFiltered);
      } else {
        setResults(filtered);
      }
      
      setIsLoading(false);
    }, 300);
  }, [searchData, selectedFilter, maxResults, calculateRelevance]);

  const handleResultClick = useCallback((result: SearchResult) => {
    // Add to recent searches
    setRecentSearches(prev => {
      const updated = [query, ...prev.filter(s => s !== query)].slice(0, 5);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      return updated;
    });

    onResultSelect?.(result);
    setIsOpen(false);
    setQuery('');
  }, [query, onResultSelect]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  }, []);

  const handleRecentSearchClick = useCallback((recentQuery: string) => {
    setQuery(recentQuery);
    performSearch(recentQuery);
  }, [performSearch]);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (error) {
        console.warn('Failed to parse recent searches:', error);
      }
    }
  }, []);

  // Perform search when query changes
  useEffect(() => {
    performSearch(query);
  }, [query, performSearch]);

  const filterOptions = useMemo(() => [
    { value: 'all', label: 'All Results' },
    { value: 'service', label: 'Services' },
    { value: 'page', label: 'Pages' },
    { value: 'resource', label: 'Resources' },
    { value: 'blog', label: 'Blog Posts' }
  ], []);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10 pr-10"
          aria-label="Search"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {isOpen && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-50 max-h-96 overflow-hidden">
          <CardContent className="p-0">
            {/* Filter Options */}
            <div className="p-3 border-b bg-gray-50">
              <div className="flex items-center gap-2 mb-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Filter by:</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {filterOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={selectedFilter === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedFilter(option.value)}
                    className="text-xs h-6"
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Search Results */}
            <div className="max-h-64 overflow-y-auto">
              {isLoading ? (
                <div className="p-4 text-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-sage-600 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-2">Searching...</p>
                </div>
              ) : results.length > 0 ? (
                <div role="listbox" aria-label="Search results">
                  {results.map((result) => (
                    <div
                      key={result.id}
                      className="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                      onClick={() => handleResultClick(result)}
                      role="option"
                      aria-selected="false"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleResultClick(result);
                        }
                      }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{result.title}</h4>
                          <p className="text-xs text-gray-600 mt-1">{result.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="secondary" className="text-xs">
                              {result.type}
                            </Badge>
                            <div className="flex gap-1">
                              {result.tags.slice(0, 2).map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <TrendingUp className="h-4 w-4 text-gray-400 ml-2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : query ? (
                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500">No results found for "{query}"</p>
                  <p className="text-xs text-gray-400 mt-1">Try different keywords or check spelling</p>
                </div>
              ) : recentSearches.length > 0 ? (
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm font-medium">Recent Searches</span>
                  </div>
                  <div className="space-y-1">
                    {recentSearches.map((recentQuery, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRecentSearchClick(recentQuery)}
                        className="w-full justify-start text-xs h-6"
                      >
                        {recentQuery}
                      </Button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 text-center">
                  <p className="text-sm text-gray-500">Start typing to search...</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Overlay to close search when clicking outside */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
