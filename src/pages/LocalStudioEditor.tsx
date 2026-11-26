import { CheckCircle2, Download, FolderGit2, ImagePlus, Lock, Plus, Save, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/ui/SectionHeader';
import contentSeed from '../data/portfolio-content.json';
import { DisciplineCategory, ExpertisePillar, LocalizedText, PortfolioProject, ProjectAsset } from '../types/portfolio';

type StudioTab = 'skills' | 'projects' | 'profile';

interface EditableContent {
  profile: typeof contentSeed.profile;
  expertise: ExpertisePillar[];
  projects: PortfolioProject[];
}

const categoryOptions: { value: DisciplineCategory; label: string }[] = [
  { value: 'ui-ux', label: 'UI/UX Design' },
  { value: 'branding-print', label: 'Desain Grafis, Branding & Cetak' },
  { value: 'ecommerce-content', label: 'E-Commerce & Konten Kreatif' },
  { value: 'noc-systems', label: 'NOC & Sistem Teknis' },
];

function makeLocalized(idText: string, enText?: string, zhText?: string): LocalizedText {
  const cleanId = idText.trim();
  return {
    id: cleanId,
    en: (enText ?? '').trim() || cleanId,
    zh: (zhText ?? '').trim() || cleanId,
  };
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `karya-${Date.now()}`;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}

async function prepareImageForUpload(
  file: File
): Promise<{ fileName: string; dataUrl: string }> {
  const rawDataUrl = await readFileAsDataUrl(file);
  const lowerName = file.name.toLowerCase();

  // SVG atau file kecil (< 1.5 MB) langsung dikirim tanpa ubah format
  if (lowerName.endsWith('.svg') || file.size <= 1.5 * 1024 * 1024) {
    return { fileName: file.name, dataUrl: rawDataUrl };
  }

  // Untuk foto berukuran besar (> 1.5 MB), perkecil resolusi maks 2000px agar ringan di web & GitHub
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal memproses gambar.'));
      el.src = rawDataUrl;
    });

    const maxDim = 2000;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { fileName: file.name, dataUrl: rawDataUrl };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const keepPng = lowerName.endsWith('.png');
    const optimizedUrl = keepPng
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', 0.9);
    const baseWithoutExt = file.name.replace(/\.[^.]+$/, '');
    const outName = `${baseWithoutExt}.${keepPng ? 'png' : 'jpg'}`;
    return { fileName: outName, dataUrl: optimizedUrl };
  } catch {
    return { fileName: file.name, dataUrl: rawDataUrl };
  }
}

async function uploadImageToLocalAssets(file: File): Promise<string> {
  const { fileName, dataUrl } = await prepareImageForUpload(file);
  let res: Response;
  try {
    res = await fetch('/__local-studio/upload-asset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName, dataUrl }),
    });
  } catch {
    throw new Error(
      'Tidak dapat terhubung ke server Studio Lokal. Pastikan server `npm run dev` sedang berjalan di http://localhost:5173.'
    );
  }
  const payload = (await res.json()) as { publicPath?: string; error?: string };
  if (!res.ok || !payload.publicPath) {
    throw new Error(payload.error || 'Gagal mengunggah gambar ke public/assets.');
  }
  return payload.publicPath;
}

export default function LocalStudioEditor() {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState<StudioTab>('skills');
  const [data, setData] = useState<EditableContent>(() =>
    structuredClone(contentSeed) as EditableContent
  );

  const [selectedSkillId, setSelectedSkillId] = useState<DisciplineCategory>('ui-ux');
  const [newSkillText, setNewSkillText] = useState('');
  const [newToolText, setNewToolText] = useState('');

  const [projectSkillFilter, setProjectSkillFilter] = useState<'all' | DisciplineCategory>('all');
  const [editingSlug, setEditingSlug] = useState<string | null>(
    data.projects[0]?.slug ?? null
  );
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectCategory, setNewProjectCategory] = useState<DisciplineCategory>('ui-ux');
  const [newAssetLabel, setNewAssetLabel] = useState('');
  const [newAssetDescription, setNewAssetDescription] = useState('');

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const selectedPillar = data.expertise.find((p) => p.id === selectedSkillId) ?? data.expertise[0];
  const selectedProject = data.projects.find((p) => p.slug === editingSlug) ?? null;

  const filteredProjects =
    projectSkillFilter === 'all'
      ? data.projects
      : data.projects.filter((p) => p.category === projectSkillFilter);

  const showStatus = (type: 'ok' | 'err', text: string) => {
    setStatusMessage({ type, text });
  };

  const handleSaveToDisk = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/__local-studio/save-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || 'Gagal menyimpan data ke proyek.');
      }
      showStatus(
        'ok',
        'Perubahan berhasil disimpan ke folder proyek! Buka GitHub Desktop → Commit & Push untuk menayangkan ke website live.'
      );
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-content-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddCapability = () => {
    const clean = newSkillText.trim();
    if (!clean || !selectedPillar) return;
    setData((prev) => ({
      ...prev,
      expertise: prev.expertise.map((pillar) =>
        pillar.id !== selectedPillar.id
          ? pillar
          : {
              ...pillar,
              capabilities: {
                id: [...pillar.capabilities.id, clean],
                en: [...pillar.capabilities.en, clean],
                zh: [...pillar.capabilities.zh, clean],
              },
            }
      ),
    }));
    setNewSkillText('');
  };

  const handleRemoveCapability = (index: number) => {
    if (!selectedPillar) return;
    setData((prev) => ({
      ...prev,
      expertise: prev.expertise.map((pillar) =>
        pillar.id !== selectedPillar.id
          ? pillar
          : {
              ...pillar,
              capabilities: {
                id: pillar.capabilities.id.filter((_, i) => i !== index),
                en: pillar.capabilities.en.filter((_, i) => i !== index),
                zh: pillar.capabilities.zh.filter((_, i) => i !== index),
              },
            }
      ),
    }));
  };

  const handleAddTool = () => {
    const clean = newToolText.trim();
    if (!clean || !selectedPillar) return;
    setData((prev) => ({
      ...prev,
      expertise: prev.expertise.map((pillar) =>
        pillar.id !== selectedPillar.id || pillar.tools.includes(clean)
          ? pillar
          : { ...pillar, tools: [...pillar.tools, clean] }
      ),
    }));
    setNewToolText('');
  };

  const handleRemoveTool = (toolToRemove: string) => {
    if (!selectedPillar) return;
    setData((prev) => ({
      ...prev,
      expertise: prev.expertise.map((pillar) =>
        pillar.id !== selectedPillar.id
          ? pillar
          : { ...pillar, tools: pillar.tools.filter((t) => t !== toolToRemove) }
      ),
    }));
  };

  const handleCreateProject = () => {
    const cleanTitle = newProjectTitle.trim();
    if (!cleanTitle) return;
    const catOption =
      categoryOptions.find((c) => c.value === newProjectCategory) ?? categoryOptions[0];
    const baseSlug = slugify(cleanTitle);
    const uniqueSlug = data.projects.some((p) => p.slug === baseSlug)
      ? `${baseSlug}-${data.projects.length + 1}`
      : baseSlug;
    const nextNumber = String(data.projects.length + 1).padStart(2, '0');

    const newProject: PortfolioProject = {
      slug: uniqueSlug,
      indexNumber: nextNumber,
      title: makeLocalized(cleanTitle),
      subtitle: makeLocalized('Deskripsi singkat karya terbaru untuk kategori ' + catOption.label),
      category: newProjectCategory,
      categoryLabel: makeLocalized(catOption.label),
      featured: false,
      organization: 'HALIMIK / Proyek Terbaru',
      period: makeLocalized('2026'),
      role: makeLocalized('Designer / Specialist'),
      overview: makeLocalized('Tuliskan ringkasan konteks dan tujuan proyek ini.'),
      responsibilities: {
        id: ['Tuliskan poin pengerjaan atau kontribusi utama Anda di proyek ini.'],
        en: ['Describe your key execution steps and responsibilities in this project.'],
        zh: ['在此填写您在该项目中的主要工作职责与执行内容。'],
      },
      deliverables: {
        id: ['Hasil utama proyek'],
        en: ['Primary project deliverable'],
        zh: ['核心交付成果'],
      },
      tools: ['Figma'],
      assets: [],
      externalLinks: [
        {
          label: makeLocalized('Google Drive Karya', 'Design Archive (Google Drive)', '设计作品档案'),
          url: data.profile.links.drive,
        },
      ],
    };

    setData((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
    setNewProjectTitle('');
    setProjectSkillFilter(newProjectCategory);
    setEditingSlug(uniqueSlug);
    showStatus('ok', `Karya baru "${cleanTitle}" ditambahkan. Jangan lupa klik "Simpan ke Proyek".`);
  };

  const updateSelectedProject = (updater: (project: PortfolioProject) => PortfolioProject) => {
    if (!selectedProject) return;
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.slug === selectedProject.slug ? updater(p) : p)),
    }));
  };

  const handleUploadProjectImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedProject) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const publicPath = await uploadImageToLocalAssets(file);
      const labelText = newAssetLabel.trim() || `${selectedProject.title.id} — ${file.name}`;
      const descText = newAssetDescription.trim();
      const newAsset: ProjectAsset = {
        id: `asset-${Date.now()}`,
        label: makeLocalized(labelText),
        src: publicPath,
        alt: makeLocalized(labelText),
        aspectRatio: '16/9',
        placeholderNote: makeLocalized(descText || labelText),
        ...(descText ? { description: makeLocalized(descText) } : {}),
      };
      updateSelectedProject((p) => ({
        ...p,
        assets: [newAsset, ...p.assets],
      }));
      setNewAssetLabel('');
      setNewAssetDescription('');
      showStatus('ok', `Foto "${file.name}" berhasil ditambahkan ke public/assets/. Klik "Simpan ke Proyek" untuk menerapkannya.`);
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Gagal mengunggah foto.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleReplaceAssetImage = async (
    assetId: string,
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !selectedProject) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const publicPath = await uploadImageToLocalAssets(file);
      updateSelectedProject((p) => ({
        ...p,
        assets: p.assets.map((a) =>
          a.id === assetId
            ? {
                ...a,
                src: publicPath,
                alt: makeLocalized(a.label.id),
              }
            : a
        ),
      }));
      showStatus(
        'ok',
        `Foto berhasil diganti dengan "${file.name}". Klik "Simpan ke Proyek" untuk menyimpan perubahan.`
      );
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Gagal mengganti foto.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleUpdateAssetField = (
    assetId: string,
    updater: (asset: ProjectAsset) => ProjectAsset
  ) => {
    updateSelectedProject((p) => ({
      ...p,
      assets: p.assets.map((a) => (a.id === assetId ? updater(a) : a)),
    }));
  };

  const handleMakePrimaryAsset = (assetId: string) => {
    updateSelectedProject((p) => {
      const target = p.assets.find((a) => a.id === assetId);
      if (!target) return p;
      return {
        ...p,
        assets: [target, ...p.assets.filter((a) => a.id !== assetId)],
      };
    });
    showStatus('ok', 'Foto dijadikan sampul utama proyek. Klik "Simpan ke Proyek" untuk menyimpan.');
  };

  const handleRemoveProjectAsset = (assetId: string) => {
    updateSelectedProject((p) => ({
      ...p,
      assets: p.assets.filter((a) => a.id !== assetId),
    }));
  };

  const handleDeleteProject = (slugToDelete: string) => {
    const remaining = data.projects.filter((p) => p.slug !== slugToDelete);
    setData((prev) => ({ ...prev, projects: remaining }));
    if (editingSlug === slugToDelete) {
      setEditingSlug(remaining[0]?.slug ?? null);
    }
    showStatus('ok', 'Karya dihapus dari daftar. Klik "Simpan ke Proyek" untuk menyimpan perubahan.');
  };

  const handleUploadAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const publicPath = await uploadImageToLocalAssets(file);
      setData((prev) => ({
        ...prev,
        profile: { ...prev.profile, avatarSrc: publicPath },
      }));
      showStatus('ok', `Foto profil "${file.name}" berhasil diunggah. Klik "Simpan ke Proyek".`);
    } catch (err) {
      showStatus('err', err instanceof Error ? err.message : 'Gagal mengunggah foto profil.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (!entered) {
    return (
      <PageWrapper title="Studio Admin Lokal">
        <div className="mx-auto max-w-xl rounded-2xl border border-editorial-border bg-editorial-surface p-8 md:p-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-editorial-accentTint px-3 py-1 text-xs font-semibold text-editorial-accent">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Mode Editor Lokal (Localhost)
          </div>
          <h1 className="font-display text-2xl font-semibold text-editorial-ink md:text-3xl">
            Studio Admin Portofolio HALIMIK
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-editorial-slate">
            Gunakan Studio Lokal ini untuk menambah atau mengedit <strong>Skill baru</strong>, mengunggah{' '}
            <strong>Foto terbaru</strong>, dan menambahkan <strong>Karya terbaru</strong> untuk setiap kategori skill tanpa perlu mengedit kode.
          </p>
          <ul className="mt-5 space-y-2 rounded-xl border border-editorial-border bg-editorial-bg p-4 text-xs leading-relaxed text-editorial-slate">
            <li>1. Edit data atau unggah gambar langsung dari komputer Anda.</li>
            <li>2. Klik tombol <strong>Simpan ke Proyek</strong> agar file lokal otomatis diperbarui.</li>
            <li>3. Buka <strong>GitHub Desktop</strong> lalu klik <strong>Commit &amp; Push</strong> agar website live ikut berubah.</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setEntered(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-editorial-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-editorial-accent"
            >
              Buka Studio Lokal
            </button>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg border border-editorial-border bg-editorial-bg px-5 py-3 text-sm font-medium text-editorial-ink hover:border-editorial-accent"
            >
              Lihat Website
            </Link>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="Studio Admin Lokal">
      <SectionHeader
        eyebrow="Studio Admin Lokal • Hanya di Komputer Anda"
        title="Kelola Skill, Foto & Karya"
        subtitle="Semua perubahan disimpan ke folder proyek lokal. Setelah klik Simpan ke Proyek, kirim ke GitHub lewat GitHub Desktop."
        action={
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex items-center gap-2 rounded-lg border border-editorial-border bg-editorial-surface px-4 py-2.5 text-xs font-semibold text-editorial-ink hover:border-editorial-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Cadangan JSON
            </button>
            <button
              type="button"
              onClick={handleSaveToDisk}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-editorial-accent px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-editorial-accentHover disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {saving ? 'Menyimpan...' : 'Simpan ke Proyek'}
            </button>
          </div>
        }
      />

      {statusMessage && (
        <div
          role="status"
          className={`mb-8 flex items-start gap-3 rounded-xl border p-4 text-sm ${
            statusMessage.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {statusMessage.type === 'ok' && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          )}
          <p>{statusMessage.text}</p>
        </div>
      )}

      <div className="mb-8 flex flex-wrap gap-2 border-b border-editorial-border pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('skills')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'skills'
              ? 'bg-editorial-ink text-white'
              : 'border border-editorial-border bg-editorial-surface text-editorial-slate hover:text-editorial-ink'
          }`}
        >
          1. Kelola Skill &amp; Keahlian
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('projects')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'projects'
              ? 'bg-editorial-ink text-white'
              : 'border border-editorial-border bg-editorial-surface text-editorial-slate hover:text-editorial-ink'
          }`}
        >
          2. Kelola Karya &amp; Foto per Skill
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('profile')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === 'profile'
              ? 'bg-editorial-ink text-white'
              : 'border border-editorial-border bg-editorial-surface text-editorial-slate hover:text-editorial-ink'
          }`}
        >
          3. Foto Profil &amp; Tautan
        </button>
      </div>

      {activeTab === 'skills' && selectedPillar && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
              Pilih Kategori Skill
            </p>
            {data.expertise.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedSkillId(pillar.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  selectedSkillId === pillar.id
                    ? 'border-editorial-accent bg-editorial-accentTint'
                    : 'border-editorial-border bg-editorial-surface hover:border-editorial-accent/50'
                }`}
              >
                <span className="text-xs font-semibold text-editorial-accent">
                  {pillar.indexNumber}
                </span>
                <p className="mt-1 font-display text-base font-semibold text-editorial-ink">
                  {pillar.title.id}
                </p>
                <p className="mt-1 text-xs text-editorial-muted">
                  {pillar.capabilities.id.length} poin keahlian &bull; {pillar.tools.length} tools
                </p>
              </button>
            ))}
          </div>

          <div className="space-y-6 rounded-2xl border border-editorial-border bg-editorial-surface p-6 md:p-8 lg:col-span-8">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                Judul Kategori (Indonesia)
              </label>
              <input
                type="text"
                value={selectedPillar.title.id}
                onChange={(e) => {
                  const val = e.target.value;
                  setData((prev) => ({
                    ...prev,
                    expertise: prev.expertise.map((p) =>
                      p.id === selectedPillar.id
                        ? { ...p, title: { ...p.title, id: val } }
                        : p
                    ),
                  }));
                }}
                className="mt-2 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2.5 text-sm text-editorial-ink"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                Ringkasan Keahlian (Indonesia)
              </label>
              <textarea
                rows={3}
                value={selectedPillar.summary.id}
                onChange={(e) => {
                  const val = e.target.value;
                  setData((prev) => ({
                    ...prev,
                    expertise: prev.expertise.map((p) =>
                      p.id === selectedPillar.id
                        ? { ...p, summary: { ...p.summary, id: val } }
                        : p
                    ),
                  }));
                }}
                className="mt-2 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2.5 text-sm text-editorial-ink"
              />
            </div>

            <div className="border-t border-editorial-border pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                Daftar Skill / Kemampuan di Kategori Ini
              </p>
              <div className="mb-4 flex gap-2">
                <input
                  type="text"
                  value={newSkillText}
                  onChange={(e) => setNewSkillText(e.target.value)}
                  placeholder="Contoh: Motion Graphics 3D / Blender"
                  className="flex-1 rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2 text-sm text-editorial-ink"
                />
                <button
                  type="button"
                  onClick={handleAddCapability}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-editorial-ink px-4 py-2 text-xs font-semibold text-white hover:bg-editorial-accent"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Tambah Skill
                </button>
              </div>
              <ul className="space-y-2">
                {selectedPillar.capabilities.id.map((cap, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2.5 text-sm"
                  >
                    <span>{cap}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCapability(idx)}
                      aria-label={`Hapus ${cap}`}
                      className="text-editorial-muted hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-editorial-border pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                Perangkat / Tools
              </p>
              <div className="mb-4 flex gap-2">
                <input
                  type="text"
                  value={newToolText}
                  onChange={(e) => setNewToolText(e.target.value)}
                  placeholder="Contoh: After Effects / Canva"
                  className="flex-1 rounded-lg border border-editorial-border bg-editorial-bg px-3.5 py-2 text-sm text-editorial-ink"
                />
                <button
                  type="button"
                  onClick={handleAddTool}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-editorial-border bg-editorial-bg px-4 py-2 text-xs font-semibold text-editorial-ink hover:border-editorial-accent"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Tambah Tool
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedPillar.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center gap-2 rounded-full border border-editorial-border bg-editorial-bg px-3 py-1 text-xs font-medium text-editorial-ink"
                  >
                    {tool}
                    <button
                      type="button"
                      onClick={() => handleRemoveTool(tool)}
                      aria-label={`Hapus ${tool}`}
                      className="text-editorial-muted hover:text-red-600"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'projects' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-accent">
                + Tambah Karya Baru
              </p>
              <input
                type="text"
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
                placeholder="Nama karya / proyek baru..."
                className="mb-2.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm text-editorial-ink"
              />
              <select
                value={newProjectCategory}
                onChange={(e) => setNewProjectCategory(e.target.value as DisciplineCategory)}
                className="mb-3 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm text-editorial-ink"
              >
                {categoryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    Skill: {opt.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleCreateProject}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-editorial-ink px-4 py-2 text-xs font-semibold text-white hover:bg-editorial-accent"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Buat Karya Baru
              </button>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-editorial-muted">
                Filter Daftar Karya Berdasarkan Skill
              </label>
              <select
                value={projectSkillFilter}
                onChange={(e) => setProjectSkillFilter(e.target.value as 'all' | DisciplineCategory)}
                className="w-full rounded-lg border border-editorial-border bg-editorial-surface px-3 py-2 text-xs font-semibold text-editorial-ink"
              >
                <option value="all">Semua Skill ({data.projects.length})</option>
                {categoryOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              {filteredProjects.map((proj) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setEditingSlug(proj.slug)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    editingSlug === proj.slug
                      ? 'border-editorial-accent bg-editorial-accentTint'
                      : 'border-editorial-border bg-editorial-surface hover:border-editorial-accent/50'
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-editorial-accent">
                    {proj.categoryLabel.id}
                  </span>
                  <p className="mt-0.5 font-display text-sm font-semibold text-editorial-ink">
                    {proj.title.id}
                  </p>
                  <p className="mt-1 text-[11px] text-editorial-muted">
                    {proj.assets.filter((a) => Boolean(a.src)).length} foto terpasang
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            {selectedProject ? (
              <div className="space-y-6 rounded-2xl border border-editorial-border bg-editorial-surface p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-editorial-border pb-4">
                  <h2 className="font-display text-xl font-semibold text-editorial-ink">
                    Edit Karya: {selectedProject.title.id}
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(selectedProject.slug)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Hapus Karya
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                      Judul Karya (Indonesia)
                    </label>
                    <input
                      type="text"
                      value={selectedProject.title.id}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSelectedProject((p) => ({
                          ...p,
                          title: { ...p.title, id: val },
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                      Kategori Skill
                    </label>
                    <select
                      value={selectedProject.category}
                      onChange={(e) => {
                        const nextCat = e.target.value as DisciplineCategory;
                        const opt = categoryOptions.find((c) => c.value === nextCat);
                        updateSelectedProject((p) => ({
                          ...p,
                          category: nextCat,
                          categoryLabel: makeLocalized(opt?.label ?? nextCat),
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                    >
                      {categoryOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                      Organisasi / Klien
                    </label>
                    <input
                      type="text"
                      value={selectedProject.organization}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSelectedProject((p) => ({ ...p, organization: val }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                      Periode
                    </label>
                    <input
                      type="text"
                      value={selectedProject.period.id}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSelectedProject((p) => ({
                          ...p,
                          period: { ...p.period, id: val },
                        }));
                      }}
                      className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    Deskripsi Singkat (Tampil di Kartu Portofolio)
                  </label>
                  <input
                    type="text"
                    value={selectedProject.subtitle.id}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSelectedProject((p) => ({
                        ...p,
                        subtitle: { ...p.subtitle, id: val },
                      }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    Ringkasan Lengkap
                  </label>
                  <textarea
                    rows={3}
                    value={selectedProject.overview.id}
                    onChange={(e) => {
                      const val = e.target.value;
                      updateSelectedProject((p) => ({
                        ...p,
                        overview: { ...p.overview, id: val },
                      }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    Poin Pengerjaan / Tanggung Jawab (1 baris = 1 poin)
                  </label>
                  <textarea
                    rows={4}
                    value={selectedProject.responsibilities.id.join('\n')}
                    onChange={(e) => {
                      const lines = e.target.value
                        .split('\n')
                        .map((l) => l.trim())
                        .filter(Boolean);
                      updateSelectedProject((p) => ({
                        ...p,
                        responsibilities: { ...p.responsibilities, id: lines },
                      }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                    Tools (pisahkan dengan tanda koma)
                  </label>
                  <input
                    type="text"
                    value={selectedProject.tools.join(', ')}
                    onChange={(e) => {
                      const list = e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean);
                      updateSelectedProject((p) => ({ ...p, tools: list }));
                    }}
                    className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-sm font-medium text-editorial-ink">
                  <input
                    type="checkbox"
                    checked={selectedProject.featured}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      updateSelectedProject((p) => ({ ...p, featured: checked }));
                    }}
                    className="h-4 w-4 rounded border-editorial-border text-editorial-accent"
                  />
                  Tampilkan sebagai Proyek Unggulan di Halaman Beranda
                </label>

                <div className="border-t border-editorial-border pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-editorial-accent">
                    Foto &amp; Gambar Karya
                  </p>
                  <div className="mb-5 rounded-xl border border-dashed border-editorial-border bg-editorial-bg p-4">
                    <p className="mb-2.5 text-xs font-semibold text-editorial-ink">
                      + Tambah Slot Foto Baru
                    </p>
                    <input
                      type="text"
                      value={newAssetLabel}
                      onChange={(e) => setNewAssetLabel(e.target.value)}
                      placeholder="Judul foto (opsional, misal: Tampilan Dasbor Utama)"
                      className="mb-2.5 w-full rounded-lg border border-editorial-border bg-editorial-surface px-3 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={newAssetDescription}
                      onChange={(e) => setNewAssetDescription(e.target.value)}
                      placeholder="Keterangan / penjelasan foto karya (opsional)"
                      className="mb-3 w-full rounded-lg border border-editorial-border bg-editorial-surface px-3 py-2 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-editorial-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-editorial-accent">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      {uploading ? 'Mengunggah...' : 'Unggah Foto Baru dari Komputer (PNG/JPG/WebP)'}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={handleUploadProjectImage}
                        disabled={uploading}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {selectedProject.assets.map((asset, assetIndex) => (
                      <div
                        key={asset.id}
                        className="flex flex-col overflow-hidden rounded-xl border border-editorial-border bg-editorial-bg"
                      >
                        {asset.src ? (
                          <div className="relative">
                            <img
                              src={asset.src}
                              alt={asset.label.id}
                              className="aspect-video w-full object-cover"
                            />
                            {assetIndex === 0 && (
                              <span className="absolute left-2.5 top-2.5 rounded-full bg-editorial-ink/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                                Sampul Utama
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="flex aspect-video flex-col items-center justify-center gap-1 p-4 text-center text-xs text-editorial-muted">
                            <span>Belum ada gambar (masih placeholder)</span>
                            {assetIndex === 0 && (
                              <span className="rounded-full border border-editorial-border bg-editorial-surface px-2.5 py-0.5 text-[10px] font-semibold text-editorial-accent">
                                Slot Sampul Utama
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex flex-1 flex-col gap-3 border-t border-editorial-border bg-editorial-surface p-3.5">
                          <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-editorial-muted">
                              Judul Foto
                            </label>
                            <input
                              type="text"
                              value={asset.label.id}
                              onChange={(e) => {
                                const val = e.target.value;
                                handleUpdateAssetField(asset.id, (a) => ({
                                  ...a,
                                  label: makeLocalized(val),
                                  alt: makeLocalized(val),
                                }));
                              }}
                              className="mt-1 w-full rounded-lg border border-editorial-border bg-editorial-bg px-2.5 py-1.5 text-xs text-editorial-ink"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-editorial-muted">
                              Keterangan Foto (Tampil di Bawah Gambar)
                            </label>
                            <textarea
                              rows={2}
                              value={asset.description?.id ?? ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                handleUpdateAssetField(asset.id, (a) => ({
                                  ...a,
                                  description: val.trim() ? makeLocalized(val) : undefined,
                                  placeholderNote: val.trim()
                                    ? makeLocalized(val)
                                    : a.placeholderNote,
                                }));
                              }}
                              placeholder="Jelaskan konteks atau isi gambar ini..."
                              className="mt-1 w-full rounded-lg border border-editorial-border bg-editorial-bg px-2.5 py-1.5 text-xs text-editorial-ink"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <label className="text-[11px] font-semibold uppercase tracking-wider text-editorial-muted">
                              Rasio
                            </label>
                            <select
                              value={asset.aspectRatio}
                              onChange={(e) => {
                                const nextRatio = e.target.value as ProjectAsset['aspectRatio'];
                                handleUpdateAssetField(asset.id, (a) => ({
                                  ...a,
                                  aspectRatio: nextRatio,
                                }));
                              }}
                              className="rounded-md border border-editorial-border bg-editorial-bg px-2 py-1 text-xs text-editorial-ink"
                            >
                              <option value="16/9">16:9 (Layar Lebar)</option>
                              <option value="4/3">4:3 (Standar)</option>
                              <option value="1/1">1:1 (Persegi)</option>
                            </select>
                          </div>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-editorial-border pt-3">
                            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-editorial-ink px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-editorial-accent">
                              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                              {asset.src ? 'Ganti Foto' : 'Unggah Foto'}
                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                onChange={(e) => handleReplaceAssetImage(asset.id, e)}
                                disabled={uploading}
                                className="sr-only"
                              />
                            </label>

                            <div className="flex items-center gap-2">
                              {assetIndex > 0 && (
                                <button
                                  type="button"
                                  onClick={() => handleMakePrimaryAsset(asset.id)}
                                  className="rounded-md border border-editorial-border bg-editorial-bg px-2.5 py-1 text-[11px] font-semibold text-editorial-ink hover:border-editorial-accent hover:text-editorial-accent"
                                >
                                  Jadikan Utama
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleRemoveProjectAsset(asset.id)}
                                aria-label="Hapus foto ini"
                                className="rounded-md p-1.5 text-editorial-muted hover:bg-red-50 hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-editorial-border bg-editorial-surface p-8 text-center text-sm text-editorial-slate">
                Pilih salah satu karya di sebelah kiri untuk mengedit atau mengunggah foto terbaru.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl border border-editorial-border bg-editorial-surface p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-semibold text-editorial-ink">
              Foto Profil (Halaman Tentang)
            </h2>
            {data.profile.avatarSrc ? (
              <div className="overflow-hidden rounded-xl border border-editorial-border">
                <img
                  src={data.profile.avatarSrc}
                  alt={data.profile.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-editorial-border bg-editorial-bg p-6 text-center text-xs text-editorial-muted">
                Belum ada foto profil yang dipasang. Unggah foto terbaru Anda di bawah ini.
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-editorial-ink px-4 py-2.5 text-xs font-semibold text-white hover:bg-editorial-accent">
                <Upload className="h-4 w-4" aria-hidden="true" />
                {uploading ? 'Mengunggah...' : 'Unggah Foto Profil'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleUploadAvatar}
                  disabled={uploading}
                  className="sr-only"
                />
              </label>
              {data.profile.avatarSrc && (
                <button
                  type="button"
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      profile: { ...prev.profile, avatarSrc: '' },
                    }))
                  }
                  className="rounded-lg border border-editorial-border px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  Hapus Foto
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-editorial-border bg-editorial-surface p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-semibold text-editorial-ink">
              Ringkasan &amp; Tautan Portofolio
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                Kalimat Pembuka Beranda (Indonesia)
              </label>
              <input
                type="text"
                value={data.profile.heroHeadline.id}
                onChange={(e) => {
                  const val = e.target.value;
                  setData((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      heroHeadline: { ...prev.profile.heroHeadline, id: val },
                    },
                  }));
                }}
                className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                Ringkasan Profesional (Indonesia)
              </label>
              <textarea
                rows={4}
                value={data.profile.summary.id}
                onChange={(e) => {
                  const val = e.target.value;
                  setData((prev) => ({
                    ...prev,
                    profile: {
                      ...prev.profile,
                      summary: { ...prev.profile.summary, id: val },
                    },
                  }));
                }}
                className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                  Link Google Slides
                </label>
                <input
                  type="url"
                  value={data.profile.links.slides}
                  onChange={(e) => {
                    const val = e.target.value;
                    setData((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        links: { ...prev.profile.links, slides: val },
                      },
                    }));
                  }}
                  className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-editorial-muted">
                  Link Google Drive
                </label>
                <input
                  type="url"
                  value={data.profile.links.drive}
                  onChange={(e) => {
                    const val = e.target.value;
                    setData((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        links: { ...prev.profile.links, drive: val },
                      },
                    }));
                  }}
                  className="mt-1.5 w-full rounded-lg border border-editorial-border bg-editorial-bg px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-editorial-border bg-editorial-bg p-4 text-xs text-editorial-slate">
              <FolderGit2 className="mt-0.5 h-4 w-4 shrink-0 text-editorial-accent" aria-hidden="true" />
              <p>
                Setelah selesai mengubah data dan mengklik <strong>Simpan ke Proyek</strong>, buka{' '}
                <strong>GitHub Desktop</strong> untuk melakukan <strong>Commit to main</strong> dan{' '}
                <strong>Push origin</strong>.
              </p>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
