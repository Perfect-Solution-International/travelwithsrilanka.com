import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { verifyAdminRequest, unauthorizedResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const ALLOWED_FOLDERS = new Set(['packages', 'blogs', 'gallery', 'reels']);
const MAX_IMAGE_BYTES = 12 * 1024 * 1024; // 12 MB
const MAX_VIDEO_BYTES = 40 * 1024 * 1024; // 40 MB

export async function POST(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const rawFolder = (formData.get('folder') || 'gallery').toString();
    const folder = ALLOWED_FOLDERS.has(rawFolder) ? rawFolder : 'gallery';

    if (!file || typeof file.arrayBuffer !== 'function') {
      return Response.json(
        { success: false, error: 'No file provided.' },
        { status: 400 }
      );
    }

    const mime = file.type || '';
    const isImage = mime.startsWith('image/');
    const isVideo = mime.startsWith('video/');

    if (!isImage && !isVideo) {
      return Response.json(
        { success: false, error: 'Only image or video files are allowed.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', folder);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    if (isImage) {
      if (buffer.length > MAX_IMAGE_BYTES) {
        return Response.json(
          { success: false, error: 'Image size must be under 12MB.' },
          { status: 400 }
        );
      }

      const filename = `${uniqueId}.webp`;
      const outputPath = path.join(uploadDir, filename);

      await sharp(buffer)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 84 })
        .toFile(outputPath);

      return Response.json({
        success: true,
        type: 'photo',
        url: `/uploads/${folder}/${filename}`,
      });
    }

    // Video / Reel upload
    if (buffer.length > MAX_VIDEO_BYTES) {
      return Response.json(
        { success: false, error: 'Video size must be under 40MB.' },
        { status: 400 }
      );
    }

    const extMap = {
      'video/mp4': 'mp4',
      'video/webm': 'webm',
      'video/quicktime': 'mov',
    };
    const ext = extMap[mime] || 'mp4';
    const filename = `${uniqueId}.${ext}`;
    const outputPath = path.join(uploadDir, filename);
    fs.writeFileSync(outputPath, buffer);

    return Response.json({
      success: true,
      type: 'reel',
      url: `/uploads/${folder}/${filename}`,
    });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message || 'Upload failed' },
      { status: 500 }
    );
  }
}
