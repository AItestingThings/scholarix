import { HeroForm } from "@/components/HeroForm";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Globe, 
  Users, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  FileText,
  Plane,
  BookOpen,
  Star,
  AlertCircle
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-4 bg-secondary text-secondary-foreground">
                🚀 Guaranteed Admission in 90 Days
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight">
                Your Dream of Studying Abroad Starts Here
              </h1>
              <p className="text-lg md:text-xl text-foreground/80 mb-8">
                Access 1,500+ international schools offering 140,000+ programs across USA, Canada, UK, Australia & more. 
                Scholarix + ApplyBoard have helped <span className="font-bold text-secondary">800,000+ students</span> get accepted. You're next.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-card rounded-lg shadow-custom-sm">
                  <div className="text-3xl font-bold text-primary">1,500+</div>
                  <div className="text-sm text-muted-foreground">Partner Schools</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg shadow-custom-sm">
                  <div className="text-3xl font-bold text-primary">140K+</div>
                  <div className="text-sm text-muted-foreground">Programs</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg shadow-custom-sm">
                  <div className="text-3xl font-bold text-secondary">800K+</div>
                  <div className="text-sm text-muted-foreground">Students Placed</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg shadow-custom-sm">
                  <div className="text-3xl font-bold text-secondary">93%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>
            
            <div>
              <HeroForm />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Why Most Nigerian Students Never Make It to Their Dream Schools
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="p-6 border-2 border-destructive/20 hover:border-destructive/40 transition-colors">
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Rejected Applications</h3>
                  <p className="text-foreground/80">
                    You applied directly to universities but got rejected – or worse, no response at all after paying ₦50K-₦150K in fees
                  </p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 border-2 border-destructive/20 hover:border-destructive/40 transition-colors">
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Confusing Process</h3>
                  <p className="text-foreground/80">
                    Dozens of requirements, deadlines, documents... you don't know where to start or who to trust
                  </p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 border-2 border-destructive/20 hover:border-destructive/40 transition-colors">
              <div className="flex items-start gap-4">
                <XCircle className="w-8 h-8 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-primary mb-2">Lost Money to Fake Agents</h3>
                  <p className="text-foreground/80">
                    Paid a "consultant" ₦300K-₦800K who promised admission but delivered nothing – now you're stuck
                  </p>
                </div>
              </div>
            </Card>
          </div>
          
          <Card className="p-6 bg-secondary/10 border-2 border-secondary/30">
            <p className="text-lg italic text-foreground">
              <span className="text-4xl text-secondary">"</span>
              I wasted ₦420,000 and missed 2 admission cycles with a fake agent. Wished I knew about Scholarix earlier.
              <span className="text-4xl text-secondary">"</span>
            </p>
            <p className="text-right font-semibold text-primary mt-2">— Chioma A., Now studying in Toronto</p>
          </Card>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              The Proven System That Gets You Accepted to Top International Schools
            </h2>
          </div>
          
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-primary mb-4">What is Scholarix?</h3>
            <p className="text-lg text-foreground/80 mb-6">
              Scholarix is Nigeria's #1 platform for international school admissions, powered by ApplyBoard – 
              the trusted global partner that has successfully placed 800,000+ students in 1,500+ schools offering 140,000+ programs worldwide.
            </p>
          </Card>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <CheckCircle2 className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">800,000+ Success Stories</h3>
              <p className="text-foreground/80">
                Join hundreds of thousands who've successfully gotten admitted through our proven system
              </p>
            </Card>
            
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <Globe className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">1,500+ Partner Schools</h3>
              <p className="text-foreground/80">
                Direct partnerships with universities in Canada, USA, UK, Australia, Ireland, New Zealand & more
              </p>
            </Card>
            
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <BookOpen className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">140,000+ Program Options</h3>
              <p className="text-foreground/80">
                Business, Engineering, IT, Medicine, Law, Arts – find your perfect program match
              </p>
            </Card>
            
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <TrendingUp className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Higher Acceptance Rates</h3>
              <p className="text-foreground/80">
                Our students have 93% admission success rate vs. 40% for direct applications
              </p>
            </Card>
            
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <Clock className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Fast-Track Processing</h3>
              <p className="text-foreground/80">
                Average admission decision: 2-4 weeks (vs. 3-6 months applying alone)
              </p>
            </Card>
            
            <Card className="p-6 hover:shadow-custom-lg transition-shadow">
              <Users className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">End-to-End Support</h3>
              <p className="text-foreground/80">
                From school selection to visa approval – we handle everything
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              From Application to Admission in 4 Simple Steps
            </h2>
            <p className="text-xl text-muted-foreground">Average time to admission: 60-90 days</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 relative overflow-hidden group hover:shadow-custom-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full flex items-center justify-center">
                <span className="text-3xl font-bold text-secondary">1</span>
              </div>
              <GraduationCap className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">FREE Assessment</h3>
              <p className="text-sm text-muted-foreground mb-3">Day 1</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Submit your profile online</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Expert review of qualifications</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Get recommendations in 24 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="font-bold">100% FREE – No payment</span>
                </li>
              </ul>
            </Card>
            
            <Card className="p-6 relative overflow-hidden group hover:shadow-custom-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full flex items-center justify-center">
                <span className="text-3xl font-bold text-secondary">2</span>
              </div>
              <BookOpen className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Choose Schools</h3>
              <p className="text-sm text-muted-foreground mb-3">Days 2-7</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Browse matched schools & programs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Compare tuition & scholarships</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Get honest advice on best fits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Select up to 5 schools to apply</span>
                </li>
              </ul>
            </Card>
            
            <Card className="p-6 relative overflow-hidden group hover:shadow-custom-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full flex items-center justify-center">
                <span className="text-3xl font-bold text-secondary">3</span>
              </div>
              <FileText className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">We Handle Applications</h3>
              <p className="text-sm text-muted-foreground mb-3">Days 8-30</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Professional document preparation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Submit to multiple schools</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Real-time status tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Negotiate better offers for you</span>
                </li>
              </ul>
            </Card>
            
            <Card className="p-6 relative overflow-hidden group hover:shadow-custom-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/10 rounded-bl-full flex items-center justify-center">
                <span className="text-3xl font-bold text-secondary">4</span>
              </div>
              <Award className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Get Admitted & Visa</h3>
              <p className="text-sm text-muted-foreground mb-3">Days 31-90</p>
              <ul className="space-y-2 text-foreground/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Receive admission letters</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Choose the best option</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Complete visa application guidance</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span>Pre-departure orientation included</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Study Destinations Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Where Can You Study?
            </h2>
          </div>
          
          <Tabs defaultValue="canada" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
              <TabsTrigger value="canada">🇨🇦 Canada</TabsTrigger>
              <TabsTrigger value="usa">🇺🇸 USA</TabsTrigger>
              <TabsTrigger value="uk">🇬🇧 UK</TabsTrigger>
              <TabsTrigger value="australia">🇦🇺 Australia</TabsTrigger>
              <TabsTrigger value="europe">🇪🇺 Europe</TabsTrigger>
            </TabsList>
            
            <TabsContent value="canada" className="space-y-6">
              <Card className="p-8">
                <Badge className="mb-4 bg-secondary text-secondary-foreground">Most Popular</Badge>
                <h3 className="text-2xl font-bold text-primary mb-4">Study in Canada</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>500+ partner schools</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Post-study work permit (3 years)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Pathway to PR/citizenship</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Average tuition: CAD $15,000-$30,000/year</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Top cities: Toronto, Vancouver, Montreal</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Business</Badge>
                      <Badge variant="secondary">IT</Badge>
                      <Badge variant="secondary">Engineering</Badge>
                      <Badge variant="secondary">Healthcare</Badge>
                      <Badge variant="secondary">Data Science</Badge>
                      <Badge variant="secondary">Hospitality</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="usa" className="space-y-6">
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Study in United States</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>400+ partner schools</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Optional Practical Training (OPT)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Scholarships available</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Average tuition: $20,000-$45,000/year</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Top cities: New York, California, Texas</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">MBA</Badge>
                      <Badge variant="secondary">Computer Science</Badge>
                      <Badge variant="secondary">Medicine</Badge>
                      <Badge variant="secondary">Engineering</Badge>
                      <Badge variant="secondary">Business Analytics</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="uk" className="space-y-6">
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Study in United Kingdom</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>250+ partner schools</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>2-year post-study work visa</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>1-year Master's programs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Average tuition: £15,000-£25,000/year</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Top cities: London, Manchester, Edinburgh</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Law</Badge>
                      <Badge variant="secondary">Finance</Badge>
                      <Badge variant="secondary">Data Science</Badge>
                      <Badge variant="secondary">Business</Badge>
                      <Badge variant="secondary">Engineering</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="australia" className="space-y-6">
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Study in Australia</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>200+ partner schools</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>2-4 year work rights after graduation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>High quality of life</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Average tuition: AUD $25,000-$40,000/year</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Top cities: Sydney, Melbourne, Brisbane</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Engineering</Badge>
                      <Badge variant="secondary">Mining</Badge>
                      <Badge variant="secondary">Hospitality</Badge>
                      <Badge variant="secondary">Business</Badge>
                      <Badge variant="secondary">Healthcare</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="europe" className="space-y-6">
              <Card className="p-8">
                <Badge className="mb-4 bg-secondary text-secondary-foreground">Low-Cost Option</Badge>
                <h3 className="text-2xl font-bold text-primary mb-4">Study in Europe</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Key Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Germany, Poland, Cyprus, Malta</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Some tuition-free programs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Schengen visa benefits</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5" />
                        <span>Average tuition: €1,000-€15,000/year</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Engineering</Badge>
                      <Badge variant="secondary">Business</Badge>
                      <Badge variant="secondary">IT</Badge>
                      <Badge variant="secondary">Arts</Badge>
                      <Badge variant="secondary">Sciences</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
          
          <div className="text-center mt-8">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 shadow-glow">
              FIND MY PERFECT SCHOOL NOW
            </Button>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-secondary/10 to-primary/10">
        <div className="container mx-auto max-w-5xl">
          <Card className="p-8 md:p-12 border-4 border-secondary shadow-glow">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-secondary text-secondary-foreground text-lg px-6 py-2">
                🎁 NOVEMBER SPECIAL
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                Full-Service Package Worth ₦850,000
              </h2>
              <p className="text-2xl font-bold text-secondary">YOU PAY: ₦0 IN SERVICE FEES</p>
            </div>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-primary">FREE Admission Assessment (₦75,000 value)</h3>
                  <ul className="text-sm text-foreground/80 mt-2 space-y-1 ml-4">
                    <li>• Eligibility evaluation</li>
                    <li>• School & program recommendations</li>
                    <li>• Scholarship opportunities identified</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-primary">FREE Application Processing (₦0 service fees)</h3>
                  <ul className="text-sm text-foreground/80 mt-2 space-y-1 ml-4">
                    <li>• Document preparation & review</li>
                    <li>• Application submission to 5 schools</li>
                    <li>• Application tracking & follow-up</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-primary">FREE Expert Consultation (₦150,000 value)</h3>
                  <ul className="text-sm text-foreground/80 mt-2 space-y-1 ml-4">
                    <li>• 1-on-1 with certified education counselor</li>
                    <li>• Unlimited WhatsApp/email support</li>
                    <li>• School comparison reports</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-primary">FREE Visa Application Support (₦200,000 value)</h3>
                  <ul className="text-sm text-foreground/80 mt-2 space-y-1 ml-4">
                    <li>• Document checklist & review</li>
                    <li>• Visa form completion assistance</li>
                    <li>• Interview preparation coaching</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg text-primary">FREE Post-Admission Services (₦425,000 value)</h3>
                  <ul className="text-sm text-foreground/80 mt-2 space-y-1 ml-4">
                    <li>• Accommodation assistance</li>
                    <li>• Flight booking guidance</li>
                    <li>• Airport pickup arrangement</li>
                    <li>• Pre-departure orientation webinar</li>
                    <li>• Alumni network access</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="text-center p-6 bg-primary/5 rounded-lg mb-6">
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-semibold">TRANSPARENCY NOTE:</span> We're compensated by our partner schools when you enroll – 
                that's why our service is FREE to students
              </p>
              <p className="text-sm text-muted-foreground">
                You only pay school application fees directly to universities – usually $50-$150 per school
              </p>
            </div>
            
            <div className="text-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-xl px-12 py-8 shadow-glow animate-pulse-slow">
                START MY APPLICATION NOW
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-16 md:py-24 px-4 bg-destructive/5">
        <div className="container mx-auto max-w-5xl">
          <Card className="p-8 border-2 border-destructive/30 bg-card">
            <div className="flex items-start gap-4 mb-6">
              <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  ⚠️ CRITICAL ADMISSION DEADLINES APPROACHING
                </h2>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-destructive/10 rounded-lg border-2 border-destructive/30">
                <h3 className="text-xl font-bold text-primary mb-3">JANUARY 2026 INTAKE</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <span><strong>Application Deadline:</strong> December 15, 2025</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <span className="font-bold text-destructive">Only 27 days left to apply!</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span><strong>Start date:</strong> January 6-20, 2026</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-6 bg-secondary/10 rounded-lg border-2 border-secondary/30">
                <h3 className="text-xl font-bold text-primary mb-3">SEPTEMBER 2026 INTAKE</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-start gap-2">
                    <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span><strong>Application Deadline:</strong> June 30, 2026</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Star className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="font-bold text-secondary">Best time to apply: NOW (more scholarships available)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span><strong>Start date:</strong> September 2026</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <p className="text-lg font-semibold text-destructive">Don't miss your intake! Apply today.</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 px-4 gradient-hero">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Take the First Step Toward Your International Education
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 text-center hover:shadow-custom-lg transition-shadow">
              <div className="text-6xl mb-4">🔥</div>
              <h3 className="text-2xl font-bold text-primary mb-4">Ready to Start?</h3>
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 mb-4 w-full shadow-glow animate-pulse-slow">
                GET FREE ASSESSMENT NOW
              </Button>
              <p className="text-sm text-muted-foreground">
                Results in 24 hours • No credit card required
              </p>
            </Card>
            
            <Card className="p-8 text-center hover:shadow-custom-lg transition-shadow">
              <div className="text-6xl mb-4">📞</div>
              <h3 className="text-2xl font-bold text-primary mb-4">Prefer to Talk?</h3>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 mb-4 w-full border-2 border-primary hover:bg-primary hover:text-primary-foreground">
                <Phone className="w-5 h-5 mr-2" />
                Call/WhatsApp: 0916 798 2089
              </Button>
              <p className="text-sm text-muted-foreground">
                Available: Mon-Sat, 9AM-7PM WAT
              </p>
            </Card>
          </div>
          
          <div className="text-center space-y-4">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span>Over 2,400 Nigerian students processed</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-secondary" />
                <span>4.8/5 rating (Google Reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-secondary" />
                <span>Official ApplyBoard Partner</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary underline">View All Partner Schools</a>
              <span>•</span>
              <a href="#" className="hover:text-primary underline">Success Stories Library</a>
              <span>•</span>
              <a href="#" className="hover:text-primary underline">Download Free Guide</a>
              <span>•</span>
              <a href="#" className="hover:text-primary underline">Check Eligibility</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl text-center">
          <p className="text-sm">
            © 2024 Scholarix. All rights reserved. | Official ApplyBoard Partner | CAC Registered
          </p>
          <p className="text-xs mt-2 opacity-80">
            Secure Application | BBB Accredited
          </p>
        </div>
      </footer>
    </div>
  );
};

const Calendar = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

export default Index;