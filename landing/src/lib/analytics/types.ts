export type Ga4Event =
  | "page_view"
  | "sign_up"
  | "login"
  | "cta_click"
  | "social_click"
  | "doc_click"
  | "faq_interaction"
  | "feature_view"
  | "demo_play"
  | "contact_submit";

export interface Ga4EventParams {
  [key: string]: string | number | boolean | undefined | null;
  page_title?: string;
  page_location?: string;
  /** Docs-relative path, e.g. /guides/quickstart.html */
  doc_path?: string;
}
