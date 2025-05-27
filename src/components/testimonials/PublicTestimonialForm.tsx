
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Star } from "lucide-react";
import { testimonialService } from "@/services/testimonialService";

export interface TestimonialSubmission {
  name: string;
  email: string;
  role?: string;
  content: string;
  rating: number;
  consentToPublish: boolean;
}

interface PublicTestimonialFormProps {
  onSubmit?: (data: TestimonialSubmission) => void;
  className?: string;
}

export default function PublicTestimonialForm({ onSubmit, className }: PublicTestimonialFormProps) {
  const [formData, setFormData] = useState<TestimonialSubmission>({
    name: "",
    email: "",
    role: "",
    content: "",
    rating: 5,
    consentToPublish: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.content) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.consentToPublish) {
      toast({
        title: "Consent required",
        description: "Please provide consent to publish your testimonial.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // If custom onSubmit is provided, use it
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Otherwise use the Supabase service
        const { error } = await testimonialService.submitTestimonial(formData);
        
        if (error) throw error;
      }
      
      setSubmitted(true);
      toast({
        title: "Testimonial submitted",
        description: "Thank you for sharing your experience!",
      });
    } catch (error) {
      console.error("Error submitting testimonial:", error);
      toast({
        title: "Submission failed",
        description: "There was an error submitting your testimonial. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStarRating = () => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => handleRatingChange(star)}
            className="focus:outline-none"
            aria-label={`Rate ${star} stars`}
          >
            <Star
              className={`h-6 w-6 ${
                star <= formData.rating
                  ? "fill-sage-400 text-sage-400"
                  : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  if (submitted) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Thank You!</CardTitle>
          <CardDescription>
            Your testimonial has been submitted successfully.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-gray-600 mb-4">
            I appreciate you taking the time to share your experience. Your feedback helps others
            understand the value of my services.
          </p>
          <Button 
            className="w-full" 
            onClick={() => {
              setFormData({
                name: "",
                email: "",
                role: "",
                content: "",
                rating: 5,
                consentToPublish: false
              });
              setSubmitted(false);
            }}
          >
            Submit Another Testimonial
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Share Your Experience</CardTitle>
        <CardDescription>
          I value your feedback! Please share your experience with my therapy services.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name <span className="text-red-500">*</span></Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Jane D."
              required
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="jane@example.com"
              required
            />
            <p className="text-xs text-gray-500">Your email will not be published.</p>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="role">How would you describe yourself? (Optional)</Label>
            <Input
              id="role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              placeholder="e.g., Anxiety Management Client, Parent of Teen Client"
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="rating">Your Rating <span className="text-red-500">*</span></Label>
            {renderStarRating()}
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="content">Your Experience <span className="text-red-500">*</span></Label>
            <Textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleInputChange}
              placeholder="Please share your experience with my services..."
              rows={5}
              required
            />
          </div>
          
          <div className="flex items-start space-x-2 pt-2">
            <Checkbox
              id="consentToPublish"
              checked={formData.consentToPublish}
              onCheckedChange={(checked) => 
                setFormData(prev => ({ ...prev, consentToPublish: checked as boolean }))
              }
              required
            />
            <div className="grid gap-1.5 leading-none">
              <Label htmlFor="consentToPublish" className="text-sm font-normal">
                I consent to having my testimonial published on the website. I understand my email will not be shared.
                <span className="text-red-500"> *</span>
              </Label>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={handleSubmit} 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Testimonial"}
        </Button>
      </CardFooter>
    </Card>
  );
}
