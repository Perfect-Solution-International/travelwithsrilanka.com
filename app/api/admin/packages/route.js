import { readJson, writeJson } from '@/lib/jsonStore';
import { verifyAdminRequest, unauthorizedResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const FILE = 'packages.json';

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function GET(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  const packages = readJson(FILE, []);
  return Response.json({ success: true, count: packages.length, packages });
}

export async function POST(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await request.json();
    const {
      title,
      duration,
      basePrice,
      category = 'short',
      subtitle = '',
      image = '/images/sigiriya-rock.jpg',
      features = [],
      popular = false,
      featured = true,
      published = true,
    } = body;

    if (!title || !duration) {
      return Response.json(
        { success: false, error: 'Title and duration are required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const baseId = slugify(title) || `pkg-${Date.now()}`;
    const id = list.some((p) => p.id === baseId)
      ? `${baseId}-${Date.now().toString().slice(-4)}`
      : baseId;

    const newPkg = {
      id,
      category,
      title: title.trim(),
      duration: duration.trim(),
      basePrice: Number(basePrice) || 0,
      popular: Boolean(popular),
      featured: Boolean(featured),
      published: Boolean(published),
      image: image.trim() || '/images/sigiriya-rock.jpg',
      subtitle: subtitle.trim(),
      features: Array.isArray(features)
        ? features.map((f) => f.trim()).filter(Boolean)
        : [],
      createdAt: new Date().toISOString(),
    };

    list.unshift(newPkg);
    writeJson(FILE, list);

    return Response.json({ success: true, package: newPkg }, { status: 201 });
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
        { success: false, error: 'Package ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) {
      return Response.json(
        { success: false, error: 'Package not found.' },
        { status: 404 }
      );
    }

    const updated = {
      ...list[idx],
      ...updates,
      basePrice:
        updates.basePrice !== undefined
          ? Number(updates.basePrice) || 0
          : list[idx].basePrice,
      features:
        updates.features !== undefined
          ? Array.isArray(updates.features)
            ? updates.features.map((f) => f.trim()).filter(Boolean)
            : list[idx].features
          : list[idx].features,
      updatedAt: new Date().toISOString(),
    };

    list[idx] = updated;
    writeJson(FILE, list);

    return Response.json({ success: true, package: updated });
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
        { success: false, error: 'Package ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []).filter((p) => p.id !== id);
    writeJson(FILE, list);

    return Response.json({ success: true, message: `Package ${id} deleted.` });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
