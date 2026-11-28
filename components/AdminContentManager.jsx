'use client';

import { useState, useEffect } from 'react';
import { CheckIcon, CloseIcon, SparkleIcon, PinIcon } from '@/components/Icons';

async function uploadMediaFile(file, folder) {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('folder', folder);
  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    body: fd,
  });
  return res.json();
}

/* ==========================================================================
   1. TOUR PACKAGES MANAGER
   ========================================================================== */
export function AdminPackagesTab({ showToast }) {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const emptyForm = {
    title: '',
    duration: '',
    basePrice: '',
    category: 'short',
    image: '',
    subtitle: '',
    featuresText: '',
    featured: true,
    popular: false,
    published: true,
  };
  const [form, setForm] = useState(emptyForm);

  const loadPackages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/packages');
      const data = await res.json();
      if (data.success) setPackages(data.packages || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPackages();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const data = await uploadMediaFile(file, 'packages');
      if (data.success) {
        setForm((prev) => ({ ...prev, image: data.url }));
        showToast('Package cover photo uploaded & optimized.');
      } else {
        showToast(data.error || 'Upload failed.');
      }
    } catch {
      showToast('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const features = form.featuresText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      ...(editingId ? { id: editingId } : {}),
      title: form.title,
      duration: form.duration,
      basePrice: Number(form.basePrice) || 0,
      category: form.category,
      image: form.image || '/images/sigiriya-rock.jpg',
      subtitle: form.subtitle,
      features,
      featured: form.featured,
      popular: form.popular,
      published: form.published,
    };

    try {
      const res = await fetch('/api/admin/packages', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editingId ? 'Package updated!' : 'New tour package added!');
        setForm(emptyForm);
        setEditingId(null);
        loadPackages();
      } else {
        showToast(data.error || 'Failed to save package.');
      }
    } catch {
      showToast('Network error saving package.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg.id);
    setForm({
      title: pkg.title || '',
      duration: pkg.duration || '',
      basePrice: pkg.basePrice || '',
      category: pkg.category || 'short',
      image: pkg.image || '',
      subtitle: pkg.subtitle || '',
      featuresText: (pkg.features || []).join('\n'),
      featured: Boolean(pkg.featured),
      popular: Boolean(pkg.popular),
      published: pkg.published !== false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this tour package?')) return;
    try {
      const res = await fetch(`/api/admin/packages?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        showToast('Package deleted.');
        loadPackages();
      }
    } catch {
      showToast('Failed to delete package.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 430px) 1fr', gap: '24px', alignItems: 'start' }}>
      {/* Left: Add / Edit Form */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', margin: 0 }}>
            {editingId ? 'Edit Tour Package' : 'Add New Tour Package'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="glass-pill"
              style={{ fontSize: '0.76rem', cursor: 'pointer' }}
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="input-group">
            <label>Package Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ella & Yala Luxury Escape"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="glass-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div className="input-group">
              <label>Duration *</label>
              <input
                type="text"
                required
                placeholder="e.g. 5 Days / 4 Nights"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="glass-input"
              />
            </div>
            <div className="input-group">
              <label>Price (USD) *</label>
              <input
                type="number"
                required
                min="0"
                placeholder="e.g. 850"
                value={form.basePrice}
                onChange={(e) => setForm({ ...form, basePrice: e.target.value })}
                className="glass-input"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="glass-input"
            >
              <option value="short">Escapes (4-5 Days)</option>
              <option value="long">Grand Journeys (10+ Days)</option>
              <option value="wildlife">Wildlife &amp; Safari</option>
              <option value="honeymoon">Romantic Honeymoon</option>
            </select>
          </div>

          <div className="input-group">
            <label>Cover Photo (Upload or URL)</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              />
              {uploading && <small style={{ color: '#34d399' }}>Uploading...</small>}
            </div>
            <input
              type="text"
              placeholder="/uploads/packages/... or https://..."
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="glass-input"
              style={{ marginTop: '6px' }}
            />
          </div>

          <div className="input-group">
            <label>Short Subtitle</label>
            <textarea
              rows={2}
              placeholder="Brief luxury summary..."
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="glass-input"
            />
          </div>

          <div className="input-group">
            <label>Included Highlights (one per line)</label>
            <textarea
              rows={4}
              placeholder={'Private AC SUV with Chauffeur-Guide\n4-Star Boutique Villa Stays\nYala 4x4 Jeep Safari'}
              value={form.featuresText}
              onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
              className="glass-input"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Show on Home Page
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.popular}
                onChange={(e) => setForm({ ...form, popular: e.target.checked })}
              />
              Most Requested Badge
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
              />
              Published
            </label>
          </div>

          <button type="submit" disabled={saving || uploading} className="btn-solid-primary" style={{ marginTop: '6px' }}>
            <CheckIcon size={15} color="#fff" />
            <span>{saving ? 'Saving...' : editingId ? 'Update Package' : 'Add Tour Package'}</span>
          </button>
        </form>
      </div>

      {/* Right: Existing Packages List */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '16px' }}>
          All Tour Packages ({packages.length})
        </h3>
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading packages...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="glass-card"
                style={{ padding: '14px 16px', display: 'flex', gap: '14px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: '1 1 260px' }}>
                  <img
                    src={pkg.image || '/images/sigiriya-rock.jpg'}
                    alt={pkg.title}
                    style={{ width: '64px', height: '54px', borderRadius: '10px', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{pkg.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {pkg.duration} · <strong style={{ color: '#34d399' }}>${pkg.basePrice}</strong> · {pkg.category}
                      {pkg.featured && ' · Home'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => handleEdit(pkg)}
                    className="btn-solid-outline"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(pkg.id)}
                    className="btn-solid-outline"
                    style={{ padding: '6px 12px', fontSize: '0.78rem', borderColor: 'rgba(239,68,68,0.4)', color: '#f87171' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   2. BLOG MANAGER
   ========================================================================== */
export function AdminBlogsTab({ showToast }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const emptyForm = {
    title: '',
    category: 'Destinations',
    coverImage: '',
    excerpt: '',
    content: '',
    status: 'published',
  };
  const [form, setForm] = useState(emptyForm);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/blogs');
      const data = await res.json();
      if (data.success) setBlogs(data.blogs || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const data = await uploadMediaFile(file, 'blogs');
      if (data.success) {
        setForm((prev) => ({ ...prev, coverImage: data.url }));
        showToast('Blog cover image uploaded.');
      } else {
        showToast(data.error || 'Upload failed.');
      }
    } catch {
      showToast('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...(editingId ? { id: editingId } : {}),
      title: form.title,
      category: form.category,
      coverImage: form.coverImage || '/images/ella-nine-arch.jpg',
      excerpt: form.excerpt,
      content: form.content,
      status: form.status,
    };

    try {
      const res = await fetch('/api/admin/blogs', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        showToast(editingId ? 'Blog post updated!' : 'Blog post published!');
        setForm(emptyForm);
        setEditingId(null);
        loadBlogs();
      } else {
        showToast(data.error || 'Failed to save blog post.');
      }
    } catch {
      showToast('Network error saving blog post.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title || '',
      category: post.category || 'Destinations',
      coverImage: post.coverImage || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      status: post.status || 'published',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog post?')) return;
    try {
      const res = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        showToast('Blog post deleted.');
        loadBlogs();
      }
    } catch {
      showToast('Failed to delete blog post.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 470px) 1fr', gap: '24px', alignItems: 'start' }}>
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', margin: 0 }}>
            {editingId ? 'Edit Blog Article' : 'Write New Blog Article'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
              }}
              className="glass-pill"
              style={{ fontSize: '0.76rem', cursor: 'pointer' }}
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="input-group">
            <label>Article Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Best Time to Visit Yala National Park"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="glass-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div className="input-group">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="glass-input"
              >
                <option value="Destinations">Destinations</option>
                <option value="Travel Tips">Travel Tips</option>
                <option value="Wildlife & Safari">Wildlife &amp; Safari</option>
                <option value="Luxury Stays">Luxury Stays</option>
                <option value="Culture & Food">Culture &amp; Food</option>
              </select>
            </div>
            <div className="input-group">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="glass-input"
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label>Cover Photo (Upload or URL)</label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              />
              {uploading && <small style={{ color: '#34d399' }}>Uploading...</small>}
            </div>
            <input
              type="text"
              placeholder="/uploads/blogs/... or /images/..."
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
              className="glass-input"
              style={{ marginTop: '6px' }}
            />
          </div>

          <div className="input-group">
            <label>Short Excerpt</label>
            <textarea
              rows={2}
              placeholder="1-2 sentence summary shown on the blog card..."
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="glass-input"
            />
          </div>

          <div className="input-group">
            <label>Article Content * (Supports ## Headings &amp; - Bullet points)</label>
            <textarea
              rows={8}
              required
              placeholder={'Write your article here...\n\n## Section Heading\nParagraph text...\n\n- Bullet point 1\n- Bullet point 2'}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="glass-input"
            />
          </div>

          <button type="submit" disabled={saving || uploading} className="btn-solid-primary" style={{ marginTop: '6px' }}>
            <SparkleIcon size={15} color="#fff" />
            <span>{saving ? 'Saving...' : editingId ? 'Update Article' : 'Publish Article'}</span>
          </button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '16px' }}>
          All Blog Posts ({blogs.length})
        </h3>
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading articles...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {blogs.map((post) => (
              <div
                key={post.id}
                className="glass-card"
                style={{ padding: '14px 16px', display: 'flex', gap: '14px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}
              >
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: '1 1 260px' }}>
                  <img
                    src={post.coverImage || '/images/ella-nine-arch.jpg'}
                    alt={post.title}
                    style={{ width: '64px', height: '54px', borderRadius: '10px', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>{post.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {post.category} · <span style={{ color: post.status === 'published' ? '#34d399' : '#fbbf24' }}>{post.status.toUpperCase()}</span> · {post.readTime}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => handleEdit(post)}
                    className="btn-solid-outline"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    className="btn-solid-outline"
                    style={{ padding: '6px 12px', fontSize: '0.78rem', borderColor: 'rgba(239,68,68,0.4)', color: '#f87171' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   3. PHOTOS & REELS MANAGER
   ========================================================================== */
export function AdminGalleryTab({ showToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const emptyForm = {
    type: 'photo',
    title: '',
    location: 'Sri Lanka',
    mediaUrl: '',
    caption: '',
  };
  const [form, setForm] = useState(emptyForm);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/gallery');
      const data = await res.json();
      if (data.success) setItems(data.items || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const folder = form.type === 'reel' ? 'reels' : 'gallery';
      const data = await uploadMediaFile(file, folder);
      if (data.success) {
        setForm((prev) => ({
          ...prev,
          type: data.type || prev.type,
          mediaUrl: data.url,
        }));
        showToast(data.type === 'reel' ? 'Reel video uploaded!' : 'Photo uploaded & optimized!');
      } else {
        showToast(data.error || 'Upload failed.');
      }
    } catch {
      showToast('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.mediaUrl) {
      showToast('Please upload a file or paste a photo/reel URL.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        showToast('Added to Photos & Reels gallery!');
        setForm(emptyForm);
        loadGallery();
      } else {
        showToast(data.error || 'Failed to add item.');
      }
    } catch {
      showToast('Network error.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this item from Gallery?')) return;
    try {
      const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        showToast('Removed from gallery.');
        loadGallery();
      }
    } catch {
      showToast('Failed to remove item.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 420px) 1fr', gap: '24px', alignItems: 'start' }}>
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '16px' }}>
          Add Photo or Travel Reel
        </h3>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="input-group">
            <label>Media Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="glass-input"
            >
              <option value="photo">Photo</option>
              <option value="reel">Reel (MP4 Video / Instagram / YouTube Shorts)</option>
            </select>
          </div>

          <div className="input-group">
            <label>Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Morning Train Over Nine Arch Bridge"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="glass-input"
            />
          </div>

          <div className="input-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="e.g. Ella, Hill Country"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="glass-input"
            />
          </div>

          <div className="input-group">
            <label>
              {form.type === 'reel'
                ? 'Upload MP4 Video (max 40MB) OR Paste Reel Link'
                : 'Upload Photo (auto-optimized) OR Paste Image URL'}
            </label>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input
                type="file"
                accept={form.type === 'reel' ? 'video/mp4,video/webm,video/quicktime' : 'image/*'}
                onChange={handleFileUpload}
                style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}
              />
              {uploading && <small style={{ color: '#34d399' }}>Uploading...</small>}
            </div>
            <input
              type="text"
              required
              placeholder={
                form.type === 'reel'
                  ? 'https://youtube.com/shorts/... or https://instagram.com/reel/...'
                  : '/uploads/gallery/... or https://...'
              }
              value={form.mediaUrl}
              onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })}
              className="glass-input"
              style={{ marginTop: '6px' }}
            />
          </div>

          <div className="input-group">
            <label>Caption (Optional)</label>
            <textarea
              rows={2}
              placeholder="Short description of this moment..."
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              className="glass-input"
            />
          </div>

          <button type="submit" disabled={saving || uploading} className="btn-solid-primary" style={{ marginTop: '6px' }}>
            <CheckIcon size={15} color="#fff" />
            <span>{saving ? 'Adding...' : form.type === 'reel' ? 'Add Reel' : 'Add Photo'}</span>
          </button>
        </form>
      </div>

      <div className="glass-panel" style={{ padding: '24px', borderRadius: '18px' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '16px' }}>
          Gallery Items ({items.length})
        </h3>
        {loading ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading gallery...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '14px' }}>
            {items.map((item) => (
              <div key={item.id} className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', height: '140px', background: '#040a12', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.type === 'photo' ? (
                    <img src={item.mediaUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span className="glass-pill" style={{ color: '#34d399', fontWeight: 700, fontSize: '0.78rem' }}>
                      REEL VIDEO
                    </span>
                  )}
                  <span
                    className="glass-pill"
                    style={{
                      position: 'absolute',
                      top: '8px',
                      left: '8px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      background: 'rgba(6,14,24,0.8)',
                    }}
                  >
                    {item.type.toUpperCase()}
                  </span>
                </div>
                <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <PinIcon size={12} color="#34d399" />
                    <span>{item.location}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="btn-solid-outline"
                    style={{ marginTop: 'auto', padding: '5px 10px', fontSize: '0.75rem', borderColor: 'rgba(239,68,68,0.4)', color: '#f87171' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
