
import React, { useState } from "react";
import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthFormProps } from "@/types/auth";

const AuthForm: React.FC<AuthFormProps> = ({ type, onSubmit }) => {
  const [identifier, setIdentifier] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(identifier);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div className="space-y-2">
        <Label htmlFor="identifier">
          {type === 'phone' ? 'Phone Number' : 'Email Address'}
        </Label>
        <Input
          id="identifier"
          type={type === 'phone' ? 'tel' : 'email'}
          placeholder={type === 'phone' ? '+91 1234567890' : 'you@example.com'}
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
      </div>
      <Button type="submit" className="w-full">
        {type === 'phone' ? (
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
  );
};

export default AuthForm;
