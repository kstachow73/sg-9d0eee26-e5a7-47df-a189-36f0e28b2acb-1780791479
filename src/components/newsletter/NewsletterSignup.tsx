
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, CheckCircle } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setEmail("");
    }, 1000);
  };

  return (
    <Card className="border-sage-200 bg-sage-50/50 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start mb-4">
          <div className="bg-sage-100 p-2 rounded-full mr-3 mt-1">
            <Mail className="h-5 w-5 text-sage-600" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Subscribe to Our Mental Health Newsletter
            </h3>
            <p className="text-gray-600 mb-4">
              Receive monthly tips, resources, and insights to support your mental health journey.
            </p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-start">
            <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-green-800 font-medium">Thank you for subscribing!</p>
              <p className="text-green-700 text-sm mt-1">
                You'll receive our next newsletter with valuable mental health resources and tips.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-sage-200 focus:border-sage-400 focus:ring-sage-400"
              />
              <Button 
                type="submit" 
                className="bg-sage-600 hover:bg-sage-700 h-11"
                disabled={isLoading}
              >
                {isLoading ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              We respect your privacy. You can unsubscribe at any time. We'll never share your email address.
            </p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
