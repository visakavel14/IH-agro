
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ExtendedUser } from "@/types/auth";

export const useAuthActions = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const signInWithEmail = async (email: string) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: true }
      });
      
      if (error) throw error;
      
      toast({
        title: "OTP Sent",
        description: "Please check your email for the verification code.",
      });
    } catch (error: any) {
      toast({
        title: "Error signing in",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const signInWithPhone = async (phone: string) => {
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone,
        options: { shouldCreateUser: true }
      });
      
      if (error) throw error;
      
      toast({
        title: "OTP Sent",
        description: "Please check your phone for the verification code.",
      });
    } catch (error: any) {
      toast({
        title: "Error sending OTP",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const verifyOTP = async (identifier: string, token: string) => {
    try {
      const params = identifier.includes('@')
        ? { email: identifier, token, type: 'email' as const }
        : { phone: identifier, token, type: 'sms' as const };
      
      const { error } = await supabase.auth.verifyOtp(params);
      
      if (error) throw error;
      
      toast({
        title: "Verified Successfully",
        description: "You are now logged in.",
      });
      
      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Verification Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const updateUserProfile = async (profileData: Partial<ExtendedUser>) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: profileData.full_name,
          preferred_language: profileData.preferred_language,
          location: profileData.location as Json,
          avatar_url: profileData.avatar_url
        })
        .eq('id', supabase.auth.getUser()?.data.user?.id);

      if (error) throw error;

      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
    } catch (error: any) {
      toast({
        title: "Error Updating Profile",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      navigate("/");
      
      toast({
        title: "Logged out",
        description: "You have been logged out successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error logging out",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  return {
    signInWithEmail,
    signInWithPhone,
    verifyOTP,
    updateUserProfile,
    logout,
  };
};
