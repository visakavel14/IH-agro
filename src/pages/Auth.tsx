
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import AuthForm from "@/components/auth/AuthForm";
import OtpForm from "@/components/auth/OtpForm";

const Auth = () => {
  const { signInWithPhone, signInWithEmail, verifyOTP } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [authType, setAuthType] = useState<'phone' | 'email'>('phone');

  const handleInitialSubmit = async (submittedIdentifier: string) => {
    try {
      setIdentifier(submittedIdentifier);
      if (authType === 'phone') {
        await signInWithPhone(submittedIdentifier);
      } else {
        await signInWithEmail(submittedIdentifier);
      }
      setShowOtpInput(true);
    } catch (error) {
      console.error("Error sending OTP", error);
    }
  };

  const handleOtpSubmit = async (otp: string) => {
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
              <AuthForm 
                type={authType} 
                onSubmit={handleInitialSubmit} 
              />
            ) : (
              <OtpForm 
                identifier={identifier} 
                onSubmit={handleOtpSubmit}
              />
            )}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
