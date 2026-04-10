export type Role = "user" | "assistant";

export interface Message {
  role: Role;
  content: string;
  loading?: boolean;
}

export type InputMode = "url" | "paste";

export interface DocSource {
  mode: InputMode;
  url: string;
  text: string;
  language: string;
  label: string;
}

export interface PopularDoc {
  name: string;
  url: string;
}
