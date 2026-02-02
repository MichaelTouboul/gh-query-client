export interface TopicItem {
  name: string;
  display_name?: string;
  short_description?: string;
  description?: string;
  created_by?: string;
  released?: string;
  created_at?: string;
  updated_at?: string;
  featured?: boolean;
  curated?: boolean;
  score?: number;
  text_matches?: Array<{ object_url: string; object_type: string; property: string; fragment: string }>;
}
