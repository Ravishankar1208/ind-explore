import { v2 as cloudinary } from 'cloudinary';
import { environment } from './environment.js';

export function getCloudinaryClient() {
  const { cloudName, apiKey, apiSecret } = environment.cloudinary;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error('Cloudinary credentials are not fully configured.');
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  return cloudinary;
}
