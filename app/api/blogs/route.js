import { readJson } from '@/lib/jsonStore';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');

    const blogs = readJson('blogs.json', [])
      .filter((b) => b.status === 'published')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (slug) {
      const post = blogs.find((b) => b.slug === slug);
      if (!post) {
        return Response.json(
          { success: false, error: 'Article not found.' },
          { status: 404 }
        );
      }
      return Response.json({ success: true, blog: post });
    }

    return Response.json({ success: true, blogs });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
