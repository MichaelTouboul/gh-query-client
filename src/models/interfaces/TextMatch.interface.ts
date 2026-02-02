export interface TextMatch {
  object_url: string;
  object_type: string;
  property: string;
  fragment: string;
  matches: Array<{ text: string; indices: [number, number] }>;
}
