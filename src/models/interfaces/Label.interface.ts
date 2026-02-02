export interface LabelItem {
  id: number;
  url: string;
  name: string;
  color?: string;
  default?: boolean;
  description?: string | null;
  score?: number;
  text_matches?: Array<{ object_url: string; object_type: string; property: string; fragment: string }>;
}
