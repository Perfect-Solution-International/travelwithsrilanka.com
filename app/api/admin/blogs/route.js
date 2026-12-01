import { readJson, writeJson } from '@/lib/jsonStore';
import { verifyAdminRequest, unauthorizedResponse } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const FILE = 'blogs.json';

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function estimateReadTime(content) {
  const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export async function GET(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  const blogs = readJson(FILE, []).sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  return Response.json({ success: true, count: blogs.length, blogs });
}

export async function POST(request) {
  const admin = verifyAdminRequest(request);
  if (!admin) return unauthorizedResponse();

  try {
    const body = await request.json();
    const {
      title,
      slug,
      category = 'Travel Guides',
      excerpt = '',
      coverImage = '/images/ella-nine-arch.jpg',
      author = admin.name || 'Hobby & Tours Editorial',
      content,
      status = 'published',
    } = body;

    if (!title || !content) {
      return Response.json(
        { success: false, error: 'Title and content are required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const baseSlug = slugify(slug || title) || `post-${Date.now()}`;
    const finalSlug = list.some((b) => b.slug === baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const now = new Date().toISOString();
    const newPost = {
      id: `blog-${Date.now()}`,
      slug: finalSlug,
      title: title.trim(),
      category: category.trim() || 'Travel Guides',
      excerpt:
        excerpt.trim() ||
        content.replace(/[#*_`>-]/g, '').trim().slice(0, 150) + '...',
      coverImage: coverImage.trim() || '/images/ella-nine-arch.jpg',
      author: author.trim(),
      readTime: estimateReadTime(content),
      status: status === 'draft' ? 'draft' : 'published',
      content: content.trim(),
      createdAt: now,
      updatedAt: now,
    };

    list.unshift(newPost);
    writeJson(FILE, list);

    return Response.json({ success: true, blog: newPost }, { status: 201 });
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
        { success: false, error: 'Blog ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []);
    const idx = list.findIndex((b) => b.id === id);
    if (idx === -1) {
      return Response.json(
        { success: false, error: 'Blog post not found.' },
        { status: 404 }
      );
    }

    const nextContent =
      updates.content !== undefined ? updates.content.trim() : list[idx].content;

    const updated = {
      ...list[idx],
      ...updates,
      content: nextContent,
      readTime: estimateReadTime(nextContent),
      updatedAt: new Date().toISOString(),
    };

    list[idx] = updated;
    writeJson(FILE, list);

    return Response.json({ success: true, blog: updated });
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
        { success: false, error: 'Blog ID is required.' },
        { status: 400 }
      );
    }

    const list = readJson(FILE, []).filter((b) => b.id !== id);
    writeJson(FILE, list);

    return Response.json({ success: true, message: `Blog ${id} deleted.` });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
