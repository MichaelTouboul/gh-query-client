export type QueryInput =
  | string
  | {
      terms?: string | string[];
      // Generic qualifiers map; arrays are joined with commas.
      qualifiers?: Record<
        string,
        string | number | boolean | Array<string | number | boolean>
      >;
    };
