import { readJson } from './jsonStore';

export function verifyAdminRequest(request) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    const cookies = Object.fromEntries(
      cookieHeader
        .split(';')
        .map((c) => c.trim())
        .filter(Boolean)
        .map((c) => {
          const [k, ...v] = c.split('=');
          return [k, v.join('=')];
        })
    );

    const token =
      cookies.admin_token ||
      request.headers.get('authorization')?.replace('Bearer ', '');

    if (!token) return null;

    const payload = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    const admin = readJson('admin.json', {
      username: 'admin',
      name: 'General Manager',
    });

    if (payload?.username && payload.username === admin.username) {
      return {
        username: admin.username,
        name: admin.name,
        email: admin.email,
        role: 'superadmin',
      };
    }

    return null;
  } catch {
    return null;
  }
}

export function unauthorizedResponse() {
  return Response.json(
    { success: false, error: 'Unauthorized. Please log in as admin.' },
    { status: 401 }
  );
}
