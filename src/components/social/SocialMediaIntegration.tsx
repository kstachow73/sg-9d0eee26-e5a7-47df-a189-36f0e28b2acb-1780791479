
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

interface SocialAccount {
  platform: string;
  username: string;
  connected: boolean;
  followers: number;
  lastPost: string;
  icon: React.ReactNode;
}

export default function SocialMediaIntegration() {
  const [socialAccounts] = useState<SocialAccount[]>([
    {
      platform: "Facebook",
      username: "@ahealthieryoucounseling",
      connected: true,
      followers: 1250,
      lastPost: "2 days ago",
      icon: <Facebook className="h-5 w-5" />
    },
    {
      platform: "Instagram",
      username: "@ahycc_therapy",
      connected: true,
      followers: 890,
      lastPost: "1 day ago",
      icon: <Instagram className="h-5 w-5" />
    },
    {
      platform: "LinkedIn",
      username: "Kevin Stachowiak, LMSW",
      connected: false,
      followers: 0,
      lastPost: "Never",
      icon: <Linkedin className="h-5 w-5" />
    },
    {
      platform: "Twitter",
      username: "@ahycc_therapy",
      connected: false,
      followers: 0,
      lastPost: "Never",
      icon: <Twitter className="h-5 w-5" />
    }
  ]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Media Integration</h1>
        <p className="text-gray-600">Manage your social media presence and engage with your community.</p>
      </div>

      <Tabs defaultValue="accounts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts">
          <div className="grid gap-4">
            {socialAccounts.map((account) => (
              <Card key={account.platform}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {account.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold">{account.platform}</h3>
                        <p className="text-sm text-gray-600">{account.username}</p>
                        {account.connected && (
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-gray-500">{account.followers} followers</span>
                            <span className="text-xs text-gray-500">Last post: {account.lastPost}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={account.connected ? "default" : "secondary"}>
                        {account.connected ? "Connected" : "Disconnected"}
                      </Badge>
                      <Button
                        variant={account.connected ? "destructive" : "default"}
                        size="sm"
                      >
                        {account.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Social Media Analytics</CardTitle>
              <CardDescription>
                Track your social media performance and engagement.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900">Total Followers</h4>
                  <p className="text-2xl font-bold text-blue-600">2,140</p>
                  <p className="text-sm text-blue-700">+12% this month</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900">Engagement Rate</h4>
                  <p className="text-2xl font-bold text-green-600">4.2%</p>
                  <p className="text-sm text-green-700">+0.8% this month</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-900">Posts This Month</h4>
                  <p className="text-2xl font-bold text-purple-600">24</p>
                  <p className="text-sm text-purple-700">+6 from last month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
