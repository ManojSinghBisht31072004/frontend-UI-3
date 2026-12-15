/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BOOKING_API_URL?: string;
  readonly VITE_BUSINESS_PHONE?: string;
  readonly VITE_BUSINESS_EMAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
