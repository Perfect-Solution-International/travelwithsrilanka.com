import { readJson } from '@/lib/jsonStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const items = readJson('gallery.json', [])
      .filter((item) => item.published !== false)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return Response.json({ success: true, items });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
