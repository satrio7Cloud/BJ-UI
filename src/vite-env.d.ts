/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_GOOGLE_MAPS_KEY?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_MAPS_ORIGIN?: string;
  readonly VITE_MIDTRANS_CLIENT_KEY?: string;
  readonly VITE_ERROR_REPORT_URL?: string;
  readonly VITE_APP_BUILD_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
