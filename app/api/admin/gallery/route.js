import { readJson, writeJson } from '@/lib/jsonStore';
import { verifyAdminRequest, unauthorizedResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const FILE = 'gallery.json';

export async function GET(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  const items = readJson(FILE, []).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  return Response.json({ success: true, count: items.length, items });
}

export async function POST(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await request.json();
    const {
      type = 'photo',
      title,
      location = 'Sri Lanka',
      mediaUrl,
      caption = '',
      published = true,
    } = body;

    if (!title || !mediaUrl) {
      return Response.json(
        { success: false, error: 'Title and media URL/file are required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const newItem = {
      id: `gal-${Date.now()}`,
      type: type === 'reel' ? 'reel' : 'photo',
      title: title.trim(),
      location: location.trim() || 'Sri Lanka',
      mediaUrl: mediaUrl.trim(),
      caption: caption.trim(),
      published: Boolean(published),
      createdAt: new Date().toISOString(),
    };

    list.unshift(newItem);
    writeJson(FILE, list);

    return Response.json({ success: true, item: newItem }, { status: 201 });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return Response.json(
        { success: false, error: 'Item ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const idx = list.findIndex((i) => i.id === id);
    if (idx === -1) {
      return Response.json(
        { success: false, error: 'Gallery item not found.' },
        { status: 404 }
      );
    }

    list[idx] = {
      ...list[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    writeJson(FILE, list);

    return Response.json({ success: true, item: list[idx] });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json(
        { success: false, error: 'Item ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []).filter((i) => i.id !== id);
    writeJson(FILE, list);

    return Response.json({ success: true, message: `Item ${id} deleted.` });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
