
import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, StarHalf, Plus, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  rating: number;
  date: string;
  approved: boolean;
}

interface TestimonialManagerProps {
  initialTestimonials?: Testimonial[];
  readOnly?: boolean;
}

export default function TestimonialManager({ initialTestimonials = [], readOnly = false }: TestimonialManagerProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [currentTestimonial, setCurrentTestimonial] = useState<Partial<Testimonial>>({});
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const handleAddTestimonial = () => {
    setCurrentTestimonial({
      id: "",
      name: "",
      role: "",
      content: "",
      rating: 5,
      date: new Date().toISOString().split("T")[0],
      approved: false,
    });
    setIsEditing(false);
  };

  const handleEditTestimonial = (testimonial: Testimonial) => {
    setCurrentTestimonial(testimonial);
    setIsEditing(true);
  };

  const handleDeleteTestimonial = (id: string) => {
    setTestimonials(testimonials.filter((t) => t.id !== id));
    toast({
      title: "Testimonial deleted",
      description: "The testimonial has been removed successfully.",
    });
  };

  const handleSaveTestimonial = () => {
    if (!currentTestimonial.name || !currentTestimonial.content) {
      toast({
        title: "Missing information",
        description: "Please provide a name and testimonial content.",
        variant: "destructive",
      });
      return;
    }

    if (isEditing) {
      setTestimonials(
        testimonials.map((t) => (t.id === currentTestimonial.id ? { ...currentTestimonial as Testimonial } : t))
      );
      toast({
        title: "Testimonial updated",
        description: "The testimonial has been updated successfully.",
      });
    } else {
      const newTestimonial: Testimonial = {
        ...currentTestimonial as Testimonial,
        id: Date.now().toString(),
      };
      setTestimonials([...testimonials, newTestimonial]);
      toast({
        title: "Testimonial added",
        description: "The new testimonial has been added successfully.",
      });
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`star-${i}`} className="h-5 w-5 fill-sage-400 text-sage-400" />);
    }

    if (hasHalfStar) {
      stars.push(<StarHalf key="half-star" className="h-5 w-5 fill-sage-400 text-sage-400" />);
    }

    return stars;
  };

  return (
    <div className="space-y-6">
      {!readOnly && (
        <div className="flex justify-end">
          <Dialog>
            <DialogTrigger asChild>
              <Button onClick={handleAddTestimonial}>
                <Plus className="h-4 w-4 mr-2" />
                Add Testimonial
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{isEditing ? "Edit Testimonial" : "Add New Testimonial"}</DialogTitle>
                <DialogDescription>
                  {isEditing
                    ? "Update the testimonial information below."
                    : "Fill in the details to add a new client testimonial."}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Client Name</Label>
                  <Input
                    id="name"
                    value={currentTestimonial.name || ""}
                    onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, name: e.target.value })}
                    placeholder="Jane D."
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Client Description (Optional)</Label>
                  <Input
                    id="role"
                    value={currentTestimonial.role || ""}
                    onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, role: e.target.value })}
                    placeholder="Anxiety Management Client"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="content">Testimonial</Label>
                  <Textarea
                    id="content"
                    value={currentTestimonial.content || ""}
                    onChange={(e) => setCurrentTestimonial({ ...currentTestimonial, content: e.target.value })}
                    placeholder="Share the client's experience..."
                    rows={4}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="rating">Rating (1-5)</Label>
                  <Input
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    step="0.5"
                    value={currentTestimonial.rating || 5}
                    onChange={(e) =>
                      setCurrentTestimonial({
                        ...currentTestimonial,
                        rating: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleSaveTestimonial}>
                  {isEditing ? "Update" : "Add"} Testimonial
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{testimonial.name}</h3>
                  {testimonial.role && <p className="text-sm text-gray-500">{testimonial.role}</p>}
                </div>
                <div className="flex">{renderStars(testimonial.rating)}</div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{testimonial.content}</p>
            </CardContent>
            {!readOnly && (
              <CardFooter className="flex justify-between pt-2">
                <span className="text-xs text-gray-400">{testimonial.date}</span>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditTestimonial(testimonial)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDeleteTestimonial(testimonial.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
