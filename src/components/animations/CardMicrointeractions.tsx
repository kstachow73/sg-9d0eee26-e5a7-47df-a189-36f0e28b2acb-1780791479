
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Share2, 
  Bookmark, 
  MessageCircle, 
  Star,
  ChevronRight,
  Eye,
  ThumbsUp
} from "lucide-react";

interface CardData {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  likes: number;
  comments: number;
  views: number;
  isBookmarked: boolean;
  rating: number;
}

interface CardMicrointeractionsProps {
  cards: CardData[];
  onCardClick?: (card: CardData) => void;
  onLike?: (cardId: string) => void;
  onBookmark?: (cardId: string) => void;
  onShare?: (cardId: string) => void;
}

export default function CardMicrointeractions({ 
  cards, 
  onCardClick, 
  onLike, 
  onBookmark, 
  onShare 
}: CardMicrointeractionsProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [likedCards, setLikedCards] = useState<Set<string>>(new Set());
  const [bookmarkedCards, setBookmarkedCards] = useState<Set<string>>(new Set());

  const handleLike = (cardId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const newLikedCards = new Set(likedCards);
    if (likedCards.has(cardId)) {
      newLikedCards.delete(cardId);
    } else {
      newLikedCards.add(cardId);
    }
    setLikedCards(newLikedCards);
    onLike?.(cardId);
  };

  const handleBookmark = (cardId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const newBookmarkedCards = new Set(bookmarkedCards);
    if (bookmarkedCards.has(cardId)) {
      newBookmarkedCards.delete(cardId);
    } else {
      newBookmarkedCards.add(cardId);
    }
    setBookmarkedCards(newBookmarkedCards);
    onBookmark?.(cardId);
  };

  const handleShare = (cardId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    onShare?.(cardId);
  };

  const cardVariants = {
    initial: { 
      scale: 1, 
      y: 0,
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)"
    },
    hover: { 
      scale: 1.02, 
      y: -4,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    tap: { 
      scale: 0.98,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  const iconVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: { scale: 1.1, rotate: 5 },
    tap: { scale: 0.9, rotate: -5 }
  };

  const likeVariants = {
    initial: { scale: 1 },
    liked: { 
      scale: [1, 1.3, 1],
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const bookmarkVariants = {
    initial: { y: 0, rotate: 0 },
    bookmarked: { 
      y: [-2, 0],
      rotate: [0, 10, 0],
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence>
        {cards.map((card) => (
          <motion.div
            key={card.id}
            variants={cardVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            onHoverStart={() => setHoveredCard(card.id)}
            onHoverEnd={() => setHoveredCard(null)}
            onClick={() => onCardClick?.(card)}
            className="cursor-pointer"
          >
            <Card className="h-full overflow-hidden border-0 bg-white shadow-sm">
              {card.image && (
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === card.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Badge variant="secondary" className="bg-white/90 text-gray-700">
                      <Eye className="h-3 w-3 mr-1" />
                      {card.views}
                    </Badge>
                  </motion.div>
                </div>
              )}

              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {card.category}
                    </Badge>
                    <CardTitle className="text-lg leading-tight">
                      {card.title}
                    </CardTitle>
                  </div>
                  <motion.div
                    className="flex items-center ml-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ 
                      opacity: hoveredCard === card.id ? 1 : 0,
                      x: hoveredCard === card.id ? 0 : 10
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="h-4 w-4 text-sage-600" />
                  </motion.div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {card.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < card.rating 
                            ? "text-yellow-400 fill-current" 
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">
                      ({card.rating})
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <motion.button
                      variants={iconVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={(e) => handleLike(card.id, e)}
                      className="p-1 rounded-full hover:bg-red-50 transition-colors"
                    >
                      <motion.div
                        variants={likeVariants}
                        animate={likedCards.has(card.id) ? "liked" : "initial"}
                      >
                        <Heart 
                          className={`h-4 w-4 ${
                            likedCards.has(card.id) 
                              ? "text-red-500 fill-current" 
                              : "text-gray-400"
                          }`}
                        />
                      </motion.div>
                    </motion.button>

                    <motion.button
                      variants={iconVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={(e) => handleBookmark(card.id, e)}
                      className="p-1 rounded-full hover:bg-blue-50 transition-colors"
                    >
                      <motion.div
                        variants={bookmarkVariants}
                        animate={bookmarkedCards.has(card.id) ? "bookmarked" : "initial"}
                      >
                        <Bookmark 
                          className={`h-4 w-4 ${
                            bookmarkedCards.has(card.id) 
                              ? "text-blue-500 fill-current" 
                              : "text-gray-400"
                          }`}
                        />
                      </motion.div>
                    </motion.button>

                    <motion.button
                      variants={iconVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={(e) => handleShare(card.id, e)}
                      className="p-1 rounded-full hover:bg-green-50 transition-colors"
                    >
                      <Share2 className="h-4 w-4 text-gray-400 hover:text-green-500" />
                    </motion.button>
                  </div>
                </div>

                <motion.div
                  className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ 
                    opacity: hoveredCard === card.id ? 1 : 0.7,
                    y: hoveredCard === card.id ? 0 : 10
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                    <span className="flex items-center">
                      <ThumbsUp className="h-3 w-3 mr-1" />
                      {card.likes + (likedCards.has(card.id) ? 1 : 0)}
                    </span>
                    <span className="flex items-center">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      {card.comments}
                    </span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: hoveredCard === card.id ? 1 : 0,
                      scale: hoveredCard === card.id ? 1 : 0.8
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                      Read More
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
