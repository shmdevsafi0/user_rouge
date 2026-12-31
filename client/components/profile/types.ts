export interface GuardianDetails {
  first_name: string;
  last_name: string;
  relationship: string;
  relationship_other: string | null;
  cin: string | null;
  id_front_url: string;
  id_back_url: string;
  signature_url: string;
}

export interface MemberDocuments {
  member_photo_url: string | null;
  birth_certificate_url: string | null;
}

export interface MemberProfile {
  id: string;
  generated_id: string;
  first_name: string;
  last_name: string;
  email: string;
  birth_date: string;
  age: number;
  gender: string;
  patrol_id: number;
  role_id: number;
  is_high_patrol: boolean;
  high_patrol_role_id: number | null;
  user_phone: string;
  additional_info: string | null;
  payment_completed: boolean;
  documents_completed: boolean;
  created_at: string;
  updated_at: string;
  documents: MemberDocuments;
  guardian: GuardianDetails | null;
}
