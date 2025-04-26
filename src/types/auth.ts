
import { User } from '@supabase/supabase-js';

export interface Location {
  district: string;
  state: string;
}

export interface ExtendedUser extends User {
  full_name?: string;
  preferred_language?: string;
  location?: Location;
  avatar_url?: string;
}

export interface AuthFormProps {
  type: 'phone' | 'email';
  onSubmit: (identifier: string) => Promise<void>;
}

export interface OtpFormProps {
  identifier: string;
  onSubmit: (otp: string) => Promise<void>;
}
