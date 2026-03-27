import { v2 as cloudinary } from 'cloudinary';
import { env } from '$env/dynamic/private';

cloudinary.config({
	cloud_name: env.CLOUDINARY_CLOUD_NAME,
	api_key: env.CLOUDINARY_API_KEY,
	api_secret: env.CLOUDINARY_API_SECRET
});

const defaultUploadFolder = env.CLOUDINARY_UPLOAD_FOLDER || 'derrickballard';

export const uploadImageToCloudinary = async (fileBuffer: Buffer, fileName: string) => {
	const safeName = fileName.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9-_]/g, '-');
	const publicId = `${defaultUploadFolder}/shows/${safeName}-${Date.now()}`;

	return new Promise<{ secureUrl: string; publicId: string }>((resolve, reject) => {
		const stream = cloudinary.uploader.upload_stream(
			{
				resource_type: 'image',
				public_id: publicId,
				overwrite: true
			},
			(error, result) => {
				if (error || !result) {
					reject(error ?? new Error('Cloudinary upload failed'));
					return;
				}

				resolve({
					secureUrl: result.secure_url,
					publicId: result.public_id
				});
			}
		);

		stream.end(fileBuffer);
	});
};
