
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lock, FileText, Calendar, MessageCircle, FileUp, Download, ExternalLink } from "lucide-react";
import SimplePracticeContactWidget from "@/components/contact/SimplePracticeContactWidget";

export default function ClientPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real implementation, this would validate against a backend
    if (loginData.email && loginData.password) {
      setIsLoggedIn(true);
      toast({
        title: "Logged in successfully",
        description: "Welcome to your client portal."
      });
    } else {
      toast({
        title: "Login failed",
        description: "Please enter your email and password.",
        variant: "destructive"
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: "", password: "" });
  };

  const handleSimplePracticeRedirect = () => {
    window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
  };

  const mockDocuments = [
    { id: "1", name: "Intake Form.pdf", date: "2025-05-01", status: "Completed" },
    { id: "2", name: "HIPAA Consent.pdf", date: "2025-05-01", status: "Completed" },
    { id: "3", name: "Treatment Plan.pdf", date: "2025-05-10", status: "Pending Review" },
    { id: "4", name: "Progress Notes.pdf", date: "2025-05-15", status: "Available" }
  ];

  const mockAppointments = [
    { id: "1", date: "2025-05-25", time: "10:00 AM", type: "Individual Therapy", status: "Confirmed" },
    { id: "2", date: "2025-06-08", time: "11:00 AM", type: "Individual Therapy", status: "Scheduled" }
  ];

  const mockMessages = [
    { id: "1", date: "2025-05-18", from: "Kevin Stachowiak, LMSW", subject: "Follow-up from my session", read: true },
    { id: "2", date: "2025-05-20", from: "Office Admin", subject: "Insurance verification complete", read: false }
  ];

  if (!isLoggedIn) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" /> Client Portal Login
          </CardTitle>
          <CardDescription>
            Access your documents, appointments, and messages securely.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                placeholder="your.email@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-sm text-sage-600 hover:underline">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
            </div>
          </form>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">or</span>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-3">
              Access my SimplePractice client portal directly:
            </p>
            <Button 
              variant="outline" 
              className="flex items-center justify-center gap-2 w-full"
              onClick={handleSimplePracticeRedirect}
            >
              Go to SimplePractice Portal
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleLogin}>
            Log In to Demo Portal
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Client Portal</CardTitle>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            Log Out
          </Button>
        </div>
        <CardDescription>
          Manage your therapy documents, appointments, and communications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="documents">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>
          
          <TabsContent value="documents" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Your Documents</h3>
              <Button size="sm">
                <FileUp className="h-4 w-4 mr-2" /> Upload Document
              </Button>
            </div>
            
            <div className="border rounded-md">
              <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50 font-medium">
                <div className="col-span-5">Document Name</div>
                <div className="col-span-3">Date</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Action</div>
              </div>
              
              {mockDocuments.map((doc) => (
                <div key={doc.id} className="grid grid-cols-12 gap-4 p-4 border-b last:border-0">
                  <div className="col-span-5 flex items-center">
                    <FileText className="h-4 w-4 mr-2 text-sage-500" />
                    {doc.name}
                  </div>
                  <div className="col-span-3">{doc.date}</div>
                  <div className="col-span-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      doc.status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : doc.status === "Pending Review"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                    }`}>
                      {doc.status}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="appointments" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Your Appointments</h3>
              <Button size="sm">
                <Calendar className="h-4 w-4 mr-2" /> Schedule New
              </Button>
            </div>
            
            <div className="border rounded-md">
              <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50 font-medium">
                <div className="col-span-3">Date</div>
                <div className="col-span-2">Time</div>
                <div className="col-span-4">Type</div>
                <div className="col-span-3">Actions</div>
              </div>
              
              {mockAppointments.map((appt) => (
                <div key={appt.id} className="grid grid-cols-12 gap-4 p-4 border-b last:border-0">
                  <div className="col-span-3">{appt.date}</div>
                  <div className="col-span-2">{appt.time}</div>
                  <div className="col-span-4">{appt.type}</div>
                  <div className="col-span-3 flex space-x-2">
                    <Button variant="outline" size="sm">Reschedule</Button>
                    <Button variant="outline" size="sm" className="text-red-500 hover:text-red-700">Cancel</Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="messages" className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Your Messages</h3>
              <Button size="sm">
                <MessageCircle className="h-4 w-4 mr-2" /> New Message
              </Button>
            </div>
            
            <div className="border rounded-md">
              <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/50 font-medium">
                <div className="col-span-3">Date</div>
                <div className="col-span-3">From</div>
                <div className="col-span-4">Subject</div>
                <div className="col-span-2">Actions</div>
              </div>
              
              {mockMessages.map((msg) => (
                <div key={msg.id} className="grid grid-cols-12 gap-4 p-4 border-b last:border-0">
                  <div className="col-span-3">{msg.date}</div>
                  <div className="col-span-3">{msg.from}</div>
                  <div className="col-span-4 font-medium">
                    {!msg.read && <span className="inline-block w-2 h-2 bg-sage-500 rounded-full mr-2"></span>}
                    {msg.subject}
                  </div>
                  <div className="col-span-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-3">
              Need to contact me directly? Use the secure contact form:
            </p>
            <div className="flex justify-center">
              <SimplePracticeContactWidget />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
