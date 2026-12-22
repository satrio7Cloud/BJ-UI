export const MAX_UPLOAD_SIZE_MB = 5;
export const MAX_UPLOAD_SIZE_BYTES = MAX_UPLOAD_SIZE_MB * 1024 * 1024;

const IMAGE_MIME_TYPES = ["image/jpeg", "image/png"];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png"];
const DOCUMENT_MIME_TYPES = [...IMAGE_MIME_TYPES, "application/pdf"];
const DOCUMENT_EXTENSIONS = [...IMAGE_EXTENSIONS, "pdf"];

interface ValidateFileOptions {
  allowedMimeTypes: string[];
  allowedExtensions: string[];
  label: string;
}

export function validateFile(file: File, options: ValidateFileOptions): string | null {
  const extension = file.name.split(".").pop()?.toLowerCase() || "";
  const mimeType = (file.type || "").toLowerCase();

  if (!options.allowedExtensions.includes(extension) || !options.allowedMimeTypes.includes(mimeType)) {
    return `${options.label}: format file tidak didukung. Gunakan ${options.allowedExtensions
      .map((ext) => ext.toUpperCase())
      .join(", ")}.`;
  }

  if (file.size === 0) {
    return `${options.label}: file kosong.`;
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return `${options.label}: ukuran file maksimal ${MAX_UPLOAD_SIZE_MB}MB.`;
  }

  return null;
}

/** Validasi foto KTP/STNK: JPG atau PNG, maksimal 5MB. */
export function validateImageUpload(file: File, label = "Dokumen"): string | null {
  return validateFile(file, {
    allowedMimeTypes: IMAGE_MIME_TYPES,
    allowedExtensions: IMAGE_EXTENSIONS,
    label,
  });
}

/** Validasi dokumen umum (bukti KTL/bayar): JPG, PNG, atau PDF, maksimal 5MB. */
export function validateDocumentUpload(file: File, label = "Dokumen"): string | null {
  return validateFile(file, {
    allowedMimeTypes: DOCUMENT_MIME_TYPES,
    allowedExtensions: DOCUMENT_EXTENSIONS,
    label,
  });
}
