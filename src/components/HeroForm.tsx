import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const HeroForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
    destination: "",
    level: "",
    education: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.whatsapp || !formData.email || !formData.destination || !formData.level || !formData.education) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    
    // Here you would normally send to backend
    console.log("Form submitted:", formData);
    toast.success("Assessment request received! We'll contact you within 24 hours.");
    
    // Reset form
    setFormData({
      name: "",
      whatsapp: "",
      email: "",
      destination: "",
      level: "",
      education: "",
    });
  };

  return (
    <div className="bg-card shadow-custom-lg rounded-2xl p-6 md:p-8 border-2 border-secondary/20">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full mb-3">
          <span className="text-2xl">🎓</span>
          <span className="text-sm font-semibold text-primary">Get FREE Admission Assessment</span>
        </div>
        <p className="text-lg font-bold text-primary">Worth ₦75,000</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Your Full Name*</Label>
          <Input
            id="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="border-2 focus:border-secondary"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp Number*</Label>
          <Input
            id="whatsapp"
            type="tel"
            placeholder="+234 XXX XXX XXXX"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            required
            className="border-2 focus:border-secondary"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address*</Label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="border-2 focus:border-secondary"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="destination">Study Destination*</Label>
          <Select value={formData.destination} onValueChange={(value) => setFormData({ ...formData, destination: value })}>
            <SelectTrigger className="border-2 focus:border-secondary">
              <SelectValue placeholder="Select destination" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="canada">Canada</SelectItem>
              <SelectItem value="usa">USA</SelectItem>
              <SelectItem value="uk">UK</SelectItem>
              <SelectItem value="australia">Australia</SelectItem>
              <SelectItem value="europe">Europe</SelectItem>
              <SelectItem value="not-sure">Not Sure Yet</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="level">Study Level*</Label>
          <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
            <SelectTrigger className="border-2 focus:border-secondary">
              <SelectValue placeholder="Select study level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="undergraduate">Undergraduate</SelectItem>
              <SelectItem value="postgraduate">Postgraduate</SelectItem>
              <SelectItem value="diploma">Diploma</SelectItem>
              <SelectItem value="language">Language Course</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="education">Current Education*</Label>
          <Select value={formData.education} onValueChange={(value) => setFormData({ ...formData, education: value })}>
            <SelectTrigger className="border-2 focus:border-secondary">
              <SelectValue placeholder="Select current education" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="secondary">Secondary School</SelectItem>
              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
              <SelectItem value="master">Master's Degree</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          type="submit" 
          className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold text-lg py-6 shadow-glow animate-pulse-slow"
        >
          GET MY FREE ASSESSMENT NOW
        </Button>
        
        <p className="text-center text-sm text-muted-foreground">
          ⏱️ Results in 24 hours | No obligation
        </p>
      </form>
    </div>
  );
};