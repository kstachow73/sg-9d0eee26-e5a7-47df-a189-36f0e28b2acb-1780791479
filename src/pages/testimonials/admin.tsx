
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ClientOnlyWithFallback } from "@/components/ClientOnly";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  date: string;
  approved: boolean;
}

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Testimonial>>({});

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("testimonials")
        .select("*")
        .order("date", { ascending: false });

      if (error) throw error;
      setTestimonials(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch testimonials");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleApprovalToggle = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from("testimonials")
        .update({ approved: !currentStatus })
        .eq("id", id);

      if (error) throw error;
      
      // Update local state
      setTestimonials(prev => 
        prev.map(item => 
          item.id === id ? { ...item, approved: !currentStatus } : item
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update testimonial");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    
    try {
      const { error } = await supabase
        .from("testimonials")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      // Update local state
      setTestimonials(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete testimonial");
      console.error(err);
    }
  };

  const handleEdit = (testimonial: Testimonial) => {
    setEditingId(testimonial.id);
    setEditForm({ ...testimonial });
  };

  const handleSaveEdit = async () => {
    if (!editingId || !editForm) return;
    
    try {
      const { error } = await supabase
        .from("testimonials")
        .update(editForm)
        .eq("id", editingId);

      if (error) throw error;
      
      // Update local state
      setTestimonials(prev => 
        prev.map(item => 
          item.id === editingId ? { ...item, ...editForm } : item
        )
      );
      
      // Reset edit state
      setEditingId(null);
      setEditForm({});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update testimonial");
      console.error(err);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Testimonials Admin</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <ClientOnlyWithFallback
          fallback={<div className="text-center py-8">Loading testimonials...</div>}
        >
          {loading ? (
            <div className="text-center py-8">Loading testimonials...</div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-8">No testimonials found.</div>
          ) : (
            <div className="grid gap-6">
              {testimonials.map(testimonial => (
                <Card key={testimonial.id} className={testimonial.approved ? "border-sage-300" : "border-gray-300 opacity-75"}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <div>
                      <CardTitle className="text-xl">
                        {editingId === testimonial.id ? (
                          <Input 
                            name="name"
                            value={editForm.name || ""}
                            onChange={handleInputChange}
                            className="mb-2"
                          />
                        ) : (
                          testimonial.name
                        )}
                      </CardTitle>
                      {editingId === testimonial.id ? (
                        <Input 
                          name="role"
                          value={editForm.role || ""}
                          onChange={handleInputChange}
                          className="mb-2"
                        />
                      ) : (
                        <p className="text-sm text-sage-600">{testimonial.role}</p>
                      )}
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Switch 
                          checked={testimonial.approved}
                          onCheckedChange={() => handleApprovalToggle(testimonial.id, testimonial.approved)}
                          id={`approve-${testimonial.id}`}
                        />
                        <Label htmlFor={`approve-${testimonial.id}`}>
                          {testimonial.approved ? "Approved" : "Unapproved"}
                        </Label>
                      </div>
                      
                      {editingId === testimonial.id ? (
                        <>
                          <Button variant="outline" onClick={handleCancelEdit}>
                            Cancel
                          </Button>
                          <Button onClick={handleSaveEdit}>
                            Save
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button variant="outline" onClick={() => handleEdit(testimonial)}>
                            Edit
                          </Button>
                          <Button variant="destructive" onClick={() => handleDelete(testimonial.id)}>
                            Delete
                          </Button>
                        </>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    {editingId === testimonial.id ? (
                      <Textarea 
                        name="content"
                        value={editForm.content || ""}
                        onChange={handleInputChange}
                        className="mb-2 min-h-[100px]"
                      />
                    ) : (
                      <p className="text-sage-700">{testimonial.content}</p>
                    )}
                    <div className="flex justify-between mt-4">
                      <div className="flex items-center">
                        <span className="text-sm text-sage-500 mr-2">Rating:</span>
                        {editingId === testimonial.id ? (
                          <Input 
                            type="number"
                            name="rating"
                            value={editForm.rating || 5}
                            onChange={handleInputChange}
                            min={1}
                            max={5}
                            className="w-16"
                          />
                        ) : (
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span key={i} className={`text-lg ${i < testimonial.rating ? "text-yellow-500" : "text-gray-300"}`}>
                                ★
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-sage-500">
                        {new Date(testimonial.date).toLocaleDateString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </ClientOnlyWithFallback>
      </div>
    </Layout>
  );
}
