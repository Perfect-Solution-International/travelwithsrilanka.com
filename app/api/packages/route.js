import { readJson } from '@/lib/jsonStore';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const packages = readJson('packages.json', []).filter(
      (pkg) => pkg.published !== false
    );
    return Response.json({ success: true, packages });
  } catch (err) {
    return Response.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
