import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { v4 as uuidv4 } from 'uuid'; // For generating unique file names
import path from 'path';

const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME;
export const R2_PUBLIC_URL_BASE = process.env.NEXT_PUBLIC_R2_PUBLIC_URL_BASE;

if (!R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_ACCOUNT_ID || !R2_BUCKET_NAME || !R2_PUBLIC_URL_BASE) {
  console.warn("Cloudflare R2 environment variables are not fully configured. Image uploads/display may not work.");
}

const ENDPOINT = `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;

const s3 = new S3Client({
  region: "auto",
  endpoint: ENDPOINT,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID || '',
    secretAccessKey: R2_SECRET_ACCESS_KEY || '',
  },
});

/**
 * Uploads a file to Cloudflare R2 and returns its key.
 * @param {File} file - The file object to upload.
 * @param {string} [folder] - Optional folder path within the bucket (e.g., 'products', 'categories').
 * @returns {Promise<string>} - The key (filename) of the uploaded image in R2.
 */
export async function uploadFileToR2(file: File, folder?: string): Promise<string> {
  const fileExtension = path.extname(file.name);
  const uniqueFileName = `${uuidv4()}${fileExtension}`;
  const key = folder ? `${folder}/${uniqueFileName}` : uniqueFileName;

  const uploadParams = {
    Bucket: R2_BUCKET_NAME,
    Key: key,
    Body: Buffer.from(await file.arrayBuffer()),
    ContentType: file.type,
  };

  try {
    await s3.send(new PutObjectCommand(uploadParams));
    return key;
  } catch (err) {
    console.error("❌ R2 Upload failed:", err);
    throw new Error("Failed to upload image to R2.");
  }
}

/**
 * Deletes a file from Cloudflare R2.
 * @param {string} key - The key (filename) of the file to delete in R2.
 */
export async function deleteFileFromR2(key: string): Promise<void> {
  const deleteParams = {
    Bucket: R2_BUCKET_NAME,
    Key: key,
  };

  try {
    await s3.send(new DeleteObjectCommand(deleteParams));
    console.log(`✅ Successfully deleted ${key} from R2.`);
  } catch (err) {
    console.error(`❌ R2 Delete failed for ${key}:`, err);
    throw new Error(`Failed to delete image ${key} from R2.`);
  }
}

/**
 * Constructs the public URL for an R2 object.
 * @param {string} key - The key (filename) of the object in R2.
 * @returns {string} - The public URL.
 */
export function getR2PublicUrl(key: string): string {
  if (!R2_PUBLIC_URL_BASE) {
    console.warn("NEXT_PUBLIC_R2_PUBLIC_URL_BASE is not configured. Using a placeholder URL.");
    return `https://placeholder.com/${key}`; // Fallback
  }
  // Ensure no double slashes in URL
  return `${R2_PUBLIC_URL_BASE.replace(/\/$/, '')}/${key.replace(/^\//, '')}`;
}