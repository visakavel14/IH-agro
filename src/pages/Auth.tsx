
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { Phone, Mail } from "lucide-react";

const Auth = () => {
  const { signInWithPhone, signInWithEmail, verifyOTP } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [authType, setAuthType] = useState<'phone' | 'email'>('phone');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (authType === 'phone') {
        await signInWithPhone(identifier);
      } else {
        await signInWithEmail(identifier);
      }
      
      setShowOtpInput(true);
    } catch (error) {
      console.error("Error sending OTP", error);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await verifyOTP(identifier, otp);
    } catch (error) {
      console.error("Error verifying OTP", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome to Sathyam Agro Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs 
            defaultValue="phone" 
            value={authType} 
            onValueChange={(value) => setAuthType(value as 'phone' | 'email')}
          >
            <TabsList className="grid grid-cols-2 w-full">
              <TabsTrigger value="phone">Phone</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
            </TabsList>

            {!showOtpInput ? (
              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="identifier">
                    {authType === 'phone' ? 'Phone Number' : 'Email Address'}
                  </Label>
                  <Input
                    id="identifier"
                    type={authType === 'phone' ? 'tel' : 'email'}
                    placeholder={authType === 'phone' ? '+91 1234567890' : 'you@example.com'}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  {authType === 'phone' ? (
                    <>
                      <Phone className="w-4 h-4 mr-2" />
                      Send Phone OTP
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email OTP
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleOtpSubmit} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Verify OTP
                </Button>
              </form>
            )}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
