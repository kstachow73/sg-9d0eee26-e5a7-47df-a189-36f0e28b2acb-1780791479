
import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Mail, Copy, FileText, Printer } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "@/hooks/use-toast";

interface ChatExportProps {
  messages: any[];
  actionProvider: any;
}

export default function ChatExport({ messages, actionProvider }: ChatExportProps) {
  const [email, setEmail] = useState("");
  const [includePersonalInfo, setIncludePersonalInfo] = useState(false);
  const [notes, setNotes] = useState("");
  const [exportFormat, setExportFormat] = useState<"text" | "pdf" | "email">("text");
  const [showSuccess, setShowSuccess] = useState(false);
  const chatTextRef = useRef<HTMLDivElement>(null);

  const formatChatForExport = () => {
    const filteredMessages = messages.filter(msg => {
      // Filter out system messages or widget messages if needed
      return msg.type !== "system" && !msg.widget;
    });

    let chatText = "Chat Transcript with A Healthier You Counseling Center\n";
    chatText += `Date: ${new Date().toLocaleDateString()}\n\n`;

    if (includePersonalInfo) {
      chatText += "Personal Notes:\n";
      chatText += notes ? notes + "\n\n" : "None\n\n";
    }

    chatText += "Conversation:\n";
    filteredMessages.forEach(msg => {
      const sender = msg.type === "bot" ? "Therapist Bot" : "You";
      chatText += `${sender}: ${msg.message}\n`;
    });

    return chatText;
  };

  const handleCopyToClipboard = () => {
    const chatText = formatChatForExport();
    navigator.clipboard.writeText(chatText).then(
      () => {
        toast({
          title: "Copied to clipboard",
          description: "Chat transcript has been copied to your clipboard.",
          duration: 3000,
        });
      },
      (err) => {
        console.error("Could not copy text: ", err);
        toast({
          title: "Copy failed",
          description: "Failed to copy to clipboard. Please try again.",
          variant: "destructive",
          duration: 3000,
        });
      }
    );
  };

  const handlePrint = () => {
    const chatText = formatChatForExport();
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Chat Transcript</title>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
              h1 { color: #4b5563; }
              pre { white-space: pre-wrap; }
            </style>
          </head>
          <body>
            <h1>Chat Transcript</h1>
            <pre>${chatText}</pre>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  };

  const handleDownload = () => {
    const chatText = formatChatForExport();
    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chat-transcript-${new Date().toLocaleDateString().replace(/\//g, "-")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleEmailExport = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the chat to the server
    // For demo purposes, we'll just show a success message
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      actionProvider.handleDefault({
        message: "I've sent a copy of our conversation to your email. Is there anything else I can help you with today?"
      });
    }, 2000);
  };

  return (
    <Card className="w-full border-sage-200">
      <CardHeader className="bg-sage-50 border-b border-sage-100">
        <CardTitle className="text-xl text-gray-800">Save or Share Conversation</CardTitle>
        <CardDescription>
          Export this chat for your records or to share with your therapist
        </CardDescription>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        {showSuccess ? (
          <Alert className="bg-green-50 border-green-200">
            <AlertTitle className="text-green-800">Email Sent Successfully</AlertTitle>
            <AlertDescription className="text-green-700">
              A copy of this conversation has been sent to your email address.
            </AlertDescription>
          </Alert>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="export-format">Choose export format:</Label>
              <div className="flex flex-wrap gap-2">
                <Button 
                  type="button" 
                  variant={exportFormat === "text" ? "default" : "outline"}
                  className={exportFormat === "text" ? "bg-sage-600" : "border-sage-300"}
                  onClick={() => setExportFormat("text")}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Text
                </Button>
                <Button 
                  type="button" 
                  variant={exportFormat === "pdf" ? "default" : "outline"}
                  className={exportFormat === "pdf" ? "bg-sage-600" : "border-sage-300"}
                  onClick={() => setExportFormat("pdf")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button 
                  type="button" 
                  variant={exportFormat === "email" ? "default" : "outline"}
                  className={exportFormat === "email" ? "bg-sage-600" : "border-sage-300"}
                  onClick={() => setExportFormat("email")}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Email
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  className="border-sage-300"
                  onClick={handlePrint}
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </div>
            
            {exportFormat === "email" && (
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="your@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            )}
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="include-personal-info" 
                checked={includePersonalInfo}
                onCheckedChange={(checked) => setIncludePersonalInfo(checked === true)}
              />
              <Label htmlFor="include-personal-info">Include personal notes</Label>
            </div>
            
            {includePersonalInfo && (
              <div className="space-y-2">
                <Label htmlFor="notes">Personal notes</Label>
                <Textarea 
                  id="notes" 
                  placeholder="Add any personal notes or context about this conversation..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            )}
            
            <div className="bg-sage-50 p-3 rounded-md border border-sage-100">
              <p className="text-sm text-gray-600">
                <FileText className="h-4 w-4 inline-block mr-1" />
                This export includes {messages.length} messages from your conversation.
              </p>
            </div>
          </>
        )}
      </CardContent>
      
      <CardFooter className="bg-gray-50 border-t border-gray-100 p-4">
        {exportFormat === "text" ? (
          <Button 
            onClick={handleCopyToClipboard} 
            className="w-full bg-sage-600 hover:bg-sage-700"
          >
            <Copy className="h-4 w-4 mr-2" />
            Copy to Clipboard
          </Button>
        ) : exportFormat === "pdf" ? (
          <Button 
            onClick={handleDownload} 
            className="w-full bg-sage-600 hover:bg-sage-700"
          >
            <Download className="h-4 w-4 mr-2" />
            Download Transcript
          </Button>
        ) : (
          <Button 
            onClick={handleEmailExport} 
            className="w-full bg-sage-600 hover:bg-sage-700"
            disabled={!email}
          >
            <Mail className="h-4 w-4 mr-2" />
            Send to Email
          </Button>
        )}
      </CardFooter>
      
      <div ref={chatTextRef} className="hidden">
        {formatChatForExport()}
      </div>
    </Card>
  );
}
