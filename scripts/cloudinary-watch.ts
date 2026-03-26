import * as fs from 'node:fs/promises';
import * as path from 'node:path';

import chokidar from 'chokidar';
import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';

const requiredEnvVars = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'] as const;

const missingEnvVars = requiredEnvVars.filter((envVarName) => !process.env[envVarName]);
if (missingEnvVars.length > 0) {
	console.error(
		`Missing required env vars: ${missingEnvVars.join(', ')}. Add them to your .env file before running this watcher.`
	);
	process.exit(1);
}

cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET
});

const watchDir = path.resolve(process.cwd(), process.env.CLOUDINARY_WATCH_DIR ?? 'static/images');
const uploadFolder = process.env.CLOUDINARY_UPLOAD_FOLDER ?? 'derrickballard';
const allowedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg']);

const toCloudinaryPathParts = (filePath: string) => {
	const relativePath = path.relative(watchDir, filePath);
	const extension = path.extname(relativePath);
	const pathWithoutExtension = relativePath.slice(0, -extension.length);
	const normalizedPath = pathWithoutExtension.split(path.sep).join('/');
	const segments = normalizedPath.split('/').filter(Boolean);
	const publicId = segments.pop() ?? 'image';
	const subFolder = segments.join('/');
	const folder = [uploadFolder, subFolder].filter(Boolean).join('/');
	const fullPublicId = folder ? `${folder}/${publicId}` : publicId;

	return { folder, publicId, fullPublicId };
};

const isAllowedImage = (filePath: string) => {
	const extension = path.extname(filePath).toLowerCase();
	return allowedExtensions.has(extension);
};

const uploadImage = async (filePath: string) => {
	if (!isAllowedImage(filePath)) return;

	try {
		const { folder, publicId } = toCloudinaryPathParts(filePath);
		const result = await cloudinary.uploader.upload(filePath, {
			resource_type: 'image',
			folder,
			public_id: publicId,
			overwrite: true
		});

		console.log(`Uploaded: ${filePath} -> ${result.secure_url}`);
	} catch (error) {
		console.error(`Upload failed for ${filePath}`);
		console.error(error);
	}
};

const removeImage = async (filePath: string) => {
	if (!isAllowedImage(filePath)) return;

	try {
		const { fullPublicId } = toCloudinaryPathParts(filePath);
		await cloudinary.uploader.destroy(fullPublicId, { resource_type: 'image' });
		console.log(`Deleted from Cloudinary: ${fullPublicId}`);
	} catch (error) {
		console.error(`Delete failed for ${filePath}`);
		console.error(error);
	}
};

const main = async () => {
	await fs.mkdir(watchDir, { recursive: true });
	console.log(`Watching ${watchDir} and uploading to Cloudinary folder "${uploadFolder}"`);

	const watcher = chokidar.watch(watchDir, {
		ignoreInitial: false,
		awaitWriteFinish: {
			stabilityThreshold: 500,
			pollInterval: 100
		}
	});

	watcher.on('add', uploadImage);
	watcher.on('change', uploadImage);
	watcher.on('unlink', removeImage);
};

main().catch((error) => {
	console.error('Failed to start Cloudinary watcher');
	console.error(error);
	process.exit(1);
});

