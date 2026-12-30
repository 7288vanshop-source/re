import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { LogOut, Plus, Search, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { ResolvedProjectImage } from '../components/ProjectLightbox';
import { useShowroom } from '../context/ShowroomContext';
import {
  DEFAULT_KITCHEN_CATEGORIES,
  KITCHEN_TYPE_OPTIONS,
} from '../data/defaults';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  ENQUIRY_STATUSES,
  EnquiryStatus,
  SLUG_REGEX,
  VALIDATION_LIMITS,
  type EnquiryRecord,
  type KitchenCategoryRecord,
  type SiteSettingsRecord,
  type TestimonialRecord,
} from '../types';
import { compressProjectImage } from '../utils/imageCompression';

type AdminTab = 'enquiries' | 'projects' | 'testimonials' | 'categories' | 'settings';

export function AdminPage() {
  const {
    authReady,
    user,
    isAdmin,
    signInWithGoogle,
    signOutUser,
    siteSettings,
    projects,
    refreshPublicData,
  } = useShowroom();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [notice, setNotice] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Project creation state
  const [projTitle, setProjTitle] = useState('');
  const [projKitchenType, setProjKitchenType] = useState(KITCHEN_TYPE_OPTIONS[0]);
  const [projStyle, setProjStyle] = useState('Modern Luxury');
  const [projLocation, setProjLocation] = useState('Kanpur');
  const [projMaterialsText, setProjMaterialsText] = useState(
    'Matte Lacquer, Quartz Countertop, Soft-Close Hardware'
  );
  const [projDescription, setProjDescription] = useState('');
  const [projFeatured, setProjFeatured] = useState(true);
  const [projUploadedRefs, setProjUploadedRefs] = useState<string[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);
  const [savingProject, setSavingProject] = useState(false);

  // Testimonials state
  const [allTestimonials, setAllTestimonials] = useState<TestimonialRecord[]>([]);
  const [testName, setTestName] = useState('');
  const [testLocation, setTestLocation] = useState('Kanpur');
  const [testProjectType, setTestProjectType] = useState('L-Shaped Kitchen');
  const [testQuote, setTestQuote] = useState('');
  const [testPhotoUrl, setTestPhotoUrl] = useState('');
  const [testPublished, setTestPublished] = useState(true);
  const [savingTestimonial, setSavingTestimonial] = useState(false);

  // Categories state
  const [adminCategories, setAdminCategories] = useState<KitchenCategoryRecord[]>([]);
  const [editingCat, setEditingCat] = useState<KitchenCategoryRecord | null>(null);
  const [savingCategory, setSavingCategory] = useState(false);

  // Site settings state
  const [settingsForm, setSettingsForm] = useState<SiteSettingsRecord>(siteSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  const showSuccess = (msg: string) => {
    setErrorBanner(null);
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const loadEnquiries = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoadingEnquiries(true);
    try {
      const snap = await getDocs(
        query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100))
      );
      setEnquiries(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryRecord, 'id'>) }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'enquiries');
    } finally {
      setLoadingEnquiries(false);
    }
  }, [authReady, isAdmin]);

  const loadAllTestimonials = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    try {
      const snap = await getDocs(
        query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'), limit(50))
      );
      setAllTestimonials(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TestimonialRecord, 'id'>) }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'testimonials');
    }
  }, [authReady, isAdmin]);

  const loadAdminCategories = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    try {
      const snap = await getDocs(query(collection(db, 'kitchenCategories'), limit(30)));
      const loaded = snap.docs
        .map((d) => ({ id: d.id, ...(d.data() as Omit<KitchenCategoryRecord, 'id'>) }))
        .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
      setAdminCategories(loaded);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'kitchenCategories');
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadEnquiries();
      void loadAllTestimonials();
      void loadAdminCategories();
    }
  }, [authReady, isAdmin, loadEnquiries, loadAllTestimonials, loadAdminCategories]);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        item.customerName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.kitchenType.toLowerCase().includes(q)
      );
    });
  }, [enquiries, searchQuery, statusFilter]);

  const handleStatusChange = async (enquiryId: string, nextStatus: EnquiryStatus) => {
    try {
      await updateDoc(doc(db, 'enquiries', enquiryId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiryId ? { ...item, status: nextStatus } : item))
      );
      showSuccess(`Updated enquiry status to "${nextStatus}".`);
    } catch (err) {
      setErrorBanner('Failed to update enquiry status.');
      handleFirestoreError(err, OperationType.UPDATE, `enquiries/${enquiryId}`);
    }
  };

  const handleProjectPhotosUpload = async (files: FileList | null) => {
    if (!files || !user) return;
    setErrorBanner(null);
    const remainingSlots = VALIDATION_LIMITS.PROJECT_IMAGES_MAX - projUploadedRefs.length;
    if (remainingSlots <= 0) {
      setErrorBanner(`Maximum ${VALIDATION_LIMITS.PROJECT_IMAGES_MAX} photographs per project.`);
      return;
    }

    const filesToProcess = Array.from(files).slice(0, remainingSlots);
    setUploadingPhotos(true);
    const newRefs: string[] = [];

    try {
      for (const file of filesToProcess) {
        const compressed = await compressProjectImage(file);
        const mediaId = `med_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
        await setDoc(doc(db, 'projectMedia', mediaId), {
          projectId: 'pending',
          fileName: compressed.fileName,
          mimeType: compressed.mimeType,
          dataUrl: compressed.dataUrl,
          uploadedBy: user.uid,
          createdAt: serverTimestamp(),
        });
        newRefs.push(`media:${mediaId}`);
      }
      setProjUploadedRefs((prev) => [...prev, ...newRefs]);
      showSuccess(`Uploaded ${newRefs.length} showroom photograph(s).`);
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingPhotos(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    const materials = projMaterialsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, VALIDATION_LIMITS.PROJECT_MATERIALS_MAX);

    if (projTitle.trim().length < VALIDATION_LIMITS.PROJECT_TITLE_MIN) {
      setErrorBanner('Please enter a project title.');
      return;
    }
    if (projDescription.trim().length < VALIDATION_LIMITS.PROJECT_DESC_MIN) {
      setErrorBanner('Please enter a project description (at least 10 characters).');
      return;
    }
    if (materials.length === 0) {
      setErrorBanner('Please list at least one material used.');
      return;
    }
    if (projUploadedRefs.length === 0) {
      setErrorBanner('Please upload at least one genuine showroom or project photograph.');
      return;
    }

    setSavingProject(true);
    const projectId = `prj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'projects', projectId), {
        title: projTitle.trim().slice(0, VALIDATION_LIMITS.PROJECT_TITLE_MAX),
        kitchenType: projKitchenType.slice(0, VALIDATION_LIMITS.KITCHEN_TYPE_MAX),
        designStyle: projStyle.trim().slice(0, 60),
        location: projLocation.trim().slice(0, VALIDATION_LIMITS.PROJECT_LOCATION_MAX),
        materials,
        description: projDescription.trim().slice(0, VALIDATION_LIMITS.PROJECT_DESC_MAX),
        imageUrls: projUploadedRefs.slice(0, VALIDATION_LIMITS.PROJECT_IMAGES_MAX),
        featured: projFeatured,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setProjTitle('');
      setProjDescription('');
      setProjUploadedRefs([]);
      await refreshPublicData();
      showSuccess('Project published to portfolio.');
    } catch (err) {
      setErrorBanner('Could not save project.');
      handleFirestoreError(err, OperationType.CREATE, `projects/${projectId}`);
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      await deleteDoc(doc(db, 'projects', projectId));
      await refreshPublicData();
      showSuccess('Project removed from portfolio.');
    } catch (err) {
      setErrorBanner('Could not delete project.');
      handleFirestoreError(err, OperationType.DELETE, `projects/${projectId}`);
    }
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);

    if (testName.trim().length < 2 || testQuote.trim().length < VALIDATION_LIMITS.TESTIMONIAL_QUOTE_MIN) {
      setErrorBanner('Please enter the customer name and a review of at least 10 characters.');
      return;
    }

    setSavingTestimonial(true);
    const testimonialId = `tst_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'testimonials', testimonialId), {
        customerName: testName.trim().slice(0, 100),
        location: testLocation.trim().slice(0, 80),
        projectType: testProjectType.trim().slice(0, 80),
        quote: testQuote.trim().slice(0, VALIDATION_LIMITS.TESTIMONIAL_QUOTE_MAX),
        photoUrl: testPhotoUrl.trim().slice(0, 500),
        published: testPublished,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setTestName('');
      setTestQuote('');
      setTestPhotoUrl('');
      await Promise.all([loadAllTestimonials(), refreshPublicData()]);
      showSuccess('Customer testimonial saved.');
    } catch (err) {
      setErrorBanner('Failed to save testimonial.');
      handleFirestoreError(err, OperationType.CREATE, `testimonials/${testimonialId}`);
    } finally {
      setSavingTestimonial(false);
    }
  };

  const handleToggleTestimonial = async (item: TestimonialRecord) => {
    try {
      await updateDoc(doc(db, 'testimonials', item.id), {
        published: !item.published,
        updatedAt: serverTimestamp(),
      });
      await Promise.all([loadAllTestimonials(), refreshPublicData()]);
      showSuccess(item.published ? 'Testimonial unpublished.' : 'Testimonial published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `testimonials/${item.id}`);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      await Promise.all([loadAllTestimonials(), refreshPublicData()]);
      showSuccess('Testimonial deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `testimonials/${id}`);
    }
  };

  const handleSeedDefaultCategories = async () => {
    setSavingCategory(true);
    try {
      for (const cat of DEFAULT_KITCHEN_CATEGORIES) {
        await setDoc(doc(db, 'kitchenCategories', cat.id), {
          name: cat.name,
          slug: cat.slug,
          shortDescription: cat.shortDescription,
          fullDescription: cat.fullDescription,
          dimensionsNote: cat.dimensionsNote,
          imageKey: cat.imageKey,
          sortOrder: cat.sortOrder,
          isActive: cat.isActive,
          updatedAt: serverTimestamp(),
        });
      }
      await Promise.all([loadAdminCategories(), refreshPublicData()]);
      showSuccess('Synchronized all 8 kitchen categories to database.');
    } catch (err) {
      setErrorBanner('Failed to initialize kitchen categories.');
      handleFirestoreError(err, OperationType.WRITE, 'kitchenCategories');
    } finally {
      setSavingCategory(false);
    }
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    setErrorBanner(null);

    const slug = editingCat.slug.trim().toLowerCase();
    if (!SLUG_REGEX.test(slug)) {
      setErrorBanner('Slug must contain only lowercase letters, numbers, and hyphens.');
      return;
    }

    setSavingCategory(true);
    try {
      await setDoc(doc(db, 'kitchenCategories', editingCat.id), {
        name: editingCat.name.trim().slice(0, VALIDATION_LIMITS.CATEGORY_NAME_MAX),
        slug,
        shortDescription: editingCat.shortDescription
          .trim()
          .slice(0, VALIDATION_LIMITS.CATEGORY_SHORT_DESC_MAX),
        fullDescription: editingCat.fullDescription
          .trim()
          .slice(0, VALIDATION_LIMITS.CATEGORY_FULL_DESC_MAX),
        dimensionsNote: editingCat.dimensionsNote.trim().slice(0, 120),
        imageKey: editingCat.imageKey.trim().slice(0, 200),
        sortOrder: Number(editingCat.sortOrder) || 1,
        isActive: editingCat.isActive,
        updatedAt: serverTimestamp(),
      });
      setEditingCat(null);
      await Promise.all([loadAdminCategories(), refreshPublicData()]);
      showSuccess('Kitchen category updated.');
    } catch (err) {
      setErrorBanner('Could not save kitchen category.');
      handleFirestoreError(err, OperationType.WRITE, `kitchenCategories/${editingCat.id}`);
    } finally {
      setSavingCategory(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setErrorBanner(null);
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        brandTagline: settingsForm.brandTagline.slice(0, 160),
        heroHeadline: settingsForm.heroHeadline.slice(0, 160),
        heroSubheading: settingsForm.heroSubheading.slice(0, 400),
        introHeading: settingsForm.introHeading.slice(0, 160),
        introBody: settingsForm.introBody.slice(0, 1000),
        ctaHeadline: settingsForm.ctaHeadline.slice(0, 160),
        ctaSubtext: settingsForm.ctaSubtext.slice(0, 400),
        showroomAddress: settingsForm.showroomAddress.slice(0, 300),
        cityRegion: settingsForm.cityRegion.slice(0, 120),
        phoneDisplay: settingsForm.phoneDisplay.slice(0, 40),
        whatsappNumber: settingsForm.whatsappNumber.slice(0, 24),
        emailAddress: settingsForm.emailAddress.slice(0, 120),
        openingHours: settingsForm.openingHours.slice(0, 160),
        googleMapsUrl: settingsForm.googleMapsUrl.slice(0, 400),
        instagramUrl: settingsForm.instagramUrl.slice(0, 300),
        facebookUrl: settingsForm.facebookUrl.slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      await refreshPublicData();
      showSuccess('Showroom content and contact details published.');
    } catch (err) {
      setErrorBanner('Failed to save showroom settings.');
      handleFirestoreError(err, OperationType.WRITE, 'siteSettings/main');
    } finally {
      setSavingSettings(false);
    }
  };

  if (!authReady) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F5F2EC] flex items-center justify-center">
        <p className="text-sm text-[#20211F]/70">Verifying administrator session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F5F2EC] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white border border-[#DCD3C5] p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-[#967741]">
              REFLECTION Showroom
            </p>
            <h1 className="font-serif text-3xl text-[#20211F]">Administrator Portal</h1>
            <p className="text-sm text-[#20211F]/75 leading-relaxed">
              Sign in with your authorized showroom Google account to manage private customer
              enquiries, genuine project photos, testimonials, and showroom contact details.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#F5F2EC] flex items-center justify-center px-5">
        <div className="max-w-md w-full bg-white border border-[#DCD3C5] p-10 space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-red-700">Access Restricted</p>
          <h1 className="font-serif text-3xl text-[#20211F]">Not Authorized</h1>
          <p className="text-sm text-[#20211F]/75 leading-relaxed">
            The account <span className="font-medium text-[#20211F]">{user.email}</span> does not
            have administrator privileges for REFLECTION Kanpur.
          </p>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="w-full py-3.5 border border-[#20211F] text-xs uppercase tracking-[0.16em] hover:bg-[#20211F] hover:text-[#F5F2EC] transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#F5F2EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="bg-[#20211F] text-[#F5F2EC] p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B89B68]">
              <ShieldCheck className="w-4 h-4" />
              <span>REFLECTION Showroom Console</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-white">
              Showroom Management Dashboard
            </h1>
            <p className="text-xs text-[#DCD3C5]/75">Signed in as {user.email}</p>
          </div>

          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#F5F2EC]/30 text-xs uppercase tracking-[0.15em] hover:bg-[#F5F2EC] hover:text-[#20211F] transition-colors self-start md:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>

        {/* Feedback Banners */}
        {notice && (
          <div className="bg-white border border-[#B89B68] px-5 py-3.5 text-sm text-[#20211F]">
            {notice}
          </div>
        )}
        {errorBanner && (
          <div className="bg-red-50 border border-red-300 px-5 py-3.5 text-sm text-red-900">
            {errorBanner}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#DCD3C5] pb-3">
          {(
            [
              { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
              { id: 'projects', label: `Projects (${projects.length})` },
              { id: 'testimonials', label: `Testimonials (${allTestimonials.length})` },
              { id: 'categories', label: 'Kitchen Categories' },
              { id: 'settings', label: 'Website Content & Contact' },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.14em] whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#20211F] text-[#F5F2EC]'
                  : 'bg-white border border-[#DCD3C5] text-[#20211F]/80 hover:border-[#20211F]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#DCD3C5] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#20211F]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search customer name, phone, city, or kitchen..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F2EC]/60 border border-[#DCD3C5] text-sm focus:outline-none focus:border-[#20211F]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['All', ...ENQUIRY_STATUSES].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 text-xs border whitespace-nowrap transition-colors ${
                      statusFilter === status
                        ? 'bg-[#20211F] text-[#F5F2EC] border-[#20211F]'
                        : 'bg-[#F5F2EC]/50 text-[#20211F]/75 border-[#DCD3C5] hover:border-[#20211F]'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {loadingEnquiries ? (
              <div className="bg-white border border-[#DCD3C5] p-12 text-center text-sm text-[#20211F]/65">
                Loading private customer enquiries...
              </div>
            ) : filteredEnquiries.length === 0 ? (
              <div className="bg-white border border-[#DCD3C5] p-12 text-center text-sm text-[#20211F]/65">
                No enquiries match your current filter.
              </div>
            ) : (
              <div className="bg-white border border-[#DCD3C5] divide-y divide-[#DCD3C5]">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                  >
                    <div className="lg:col-span-4 space-y-1">
                      <h3 className="font-serif text-xl text-[#20211F]">{enq.customerName}</h3>
                      <p className="text-sm text-[#20211F] tabular-nums">{enq.phone}</p>
                      {enq.email && <p className="text-xs text-[#20211F]/65">{enq.email}</p>}
                      <p className="text-xs text-[#20211F]/65">City: {enq.city}</p>
                    </div>

                    <div className="lg:col-span-5 space-y-1.5 text-sm text-[#20211F]/80">
                      <p>
                        <span className="text-[#20211F]/55">Layout:</span> {enq.kitchenType} ·{' '}
                        <span className="tabular-nums">{enq.budget}</span>
                      </p>
                      <p className="tabular-nums">
                        <span className="text-[#20211F]/55">Preferred Date:</span>{' '}
                        {enq.preferredDate}
                      </p>
                      {enq.requirements && (
                        <p className="text-xs text-[#20211F]/75 bg-[#F5F2EC]/70 p-3 border border-[#DCD3C5]/70">
                          {enq.requirements}
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-3 flex flex-col gap-2">
                      <label className="text-[11px] uppercase tracking-[0.14em] text-[#20211F]/55">
                        Enquiry Status
                      </label>
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          void handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                        }
                        className="px-3 py-2.5 bg-[#F5F2EC] border border-[#DCD3C5] text-sm text-[#20211F]"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleCreateProject}
              className="lg:col-span-5 bg-white border border-[#DCD3C5] p-7 space-y-5"
            >
              <h2 className="font-serif text-2xl text-[#20211F]">Add Genuine Project</h2>
              <p className="text-xs text-[#20211F]/65 leading-relaxed">
                Upload authentic showroom or completed client residence photography. Uploaded
                images are automatically optimized before saving.
              </p>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Project Name *
                </span>
                <input
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="e.g. Swaroop Nagar Residence"
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Kitchen Type
                  </span>
                  <select
                    value={projKitchenType}
                    onChange={(e) => setProjKitchenType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  >
                    {KITCHEN_TYPE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Design Style
                  </span>
                  <input
                    type="text"
                    required
                    value={projStyle}
                    onChange={(e) => setProjStyle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Location
                </span>
                <input
                  type="text"
                  required
                  value={projLocation}
                  onChange={(e) => setProjLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Materials (comma-separated) *
                </span>
                <input
                  type="text"
                  required
                  value={projMaterialsText}
                  onChange={(e) => setProjMaterialsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Project Description *
                </span>
                <textarea
                  rows={3}
                  required
                  value={projDescription}
                  onChange={(e) => setProjDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70 block">
                  Project Photographs ({projUploadedRefs.length}/{VALIDATION_LIMITS.PROJECT_IMAGES_MAX}) *
                </span>
                <label className="flex items-center justify-center gap-2 border border-dashed border-[#20211F]/40 bg-[#F5F2EC]/50 py-4 px-4 cursor-pointer hover:border-[#20211F] transition-colors text-xs uppercase tracking-[0.14em]">
                  <Upload className="w-4 h-4" />
                  <span>{uploadingPhotos ? 'Optimizing & Uploading...' : 'Upload Genuine Photos'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadingPhotos}
                    onChange={(e) => void handleProjectPhotosUpload(e.target.files)}
                    className="hidden"
                  />
                </label>

                {projUploadedRefs.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    {projUploadedRefs.map((ref, idx) => (
                      <div key={ref} className="relative aspect-square border border-[#DCD3C5]">
                        <ResolvedProjectImage
                          imageRef={ref}
                          alt={`Uploaded ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setProjUploadedRefs((prev) => prev.filter((item) => item !== ref))
                          }
                          className="absolute top-1 right-1 bg-[#20211F]/80 text-white text-[10px] px-1.5 py-0.5"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2.5 text-sm">
                <input
                  type="checkbox"
                  checked={projFeatured}
                  onChange={(e) => setProjFeatured(e.target.checked)}
                />
                <span>Feature on Homepage</span>
              </label>

              <button
                type="submit"
                disabled={savingProject || uploadingPhotos}
                className="w-full py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] disabled:opacity-50 transition-colors"
              >
                {savingProject ? 'Publishing...' : 'Publish Project'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {projects.length === 0 ? (
                <div className="bg-white border border-[#DCD3C5] p-10 text-sm text-[#20211F]/70">
                  No completed projects uploaded yet. Use the form on the left to publish authentic
                  showroom or residential installations.
                </div>
              ) : (
                projects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-[#DCD3C5] p-5 flex flex-col sm:flex-row gap-5 items-start justify-between"
                  >
                    <div className="flex gap-4 items-start">
                      <div className="w-24 h-20 shrink-0 bg-[#EBE5DA] border border-[#DCD3C5] overflow-hidden">
                        {p.imageUrls?.[0] && (
                          <ResolvedProjectImage
                            imageRef={p.imageUrls[0]}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-xl text-[#20211F]">{p.title}</h3>
                        <p className="text-xs text-[#20211F]/65">
                          {p.kitchenType} · {p.designStyle} · {p.location}
                        </p>
                        <p className="text-xs text-[#20211F]/75 line-clamp-2">{p.description}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteProject(p.id)}
                      aria-label={`Delete ${p.title}`}
                      className="inline-flex items-center gap-1.5 text-xs text-red-700 hover:text-red-900 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleCreateTestimonial}
              className="lg:col-span-5 bg-white border border-[#DCD3C5] p-7 space-y-4"
            >
              <h2 className="font-serif text-2xl text-[#20211F]">Add Genuine Client Review</h2>

              <label className="block space-y-1">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Customer Name *
                </span>
                <input
                  type="text"
                  required
                  value={testName}
                  onChange={(e) => setTestName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Location *
                  </span>
                  <input
                    type="text"
                    required
                    value={testLocation}
                    onChange={(e) => setTestLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Project Type *
                  </span>
                  <input
                    type="text"
                    required
                    value={testProjectType}
                    onChange={(e) => setTestProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Verified Review Quote *
                </span>
                <textarea
                  rows={4}
                  required
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Customer Photo URL (Optional)
                </span>
                <input
                  type="url"
                  value={testPhotoUrl}
                  onChange={(e) => setTestPhotoUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={testPublished}
                  onChange={(e) => setTestPublished(e.target.checked)}
                />
                <span>Publish on Website</span>
              </label>

              <button
                type="submit"
                disabled={savingTestimonial}
                className="w-full py-3.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
              >
                {savingTestimonial ? 'Saving...' : 'Add Testimonial'}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {allTestimonials.length === 0 ? (
                <div className="bg-white border border-[#DCD3C5] p-10 text-sm text-[#20211F]/70">
                  No customer testimonials added yet.
                </div>
              ) : (
                allTestimonials.map((t) => (
                  <div
                    key={t.id}
                    className="bg-white border border-[#DCD3C5] p-6 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-lg text-[#20211F]">{t.customerName}</h3>
                        <p className="text-xs text-[#20211F]/65">
                          {t.projectType} · {t.location} ·{' '}
                          {t.published ? 'Published' : 'Draft'}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => void handleToggleTestimonial(t)}
                          className="underline text-[#20211F] hover:text-[#967741]"
                        >
                          {t.published ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDeleteTestimonial(t.id)}
                          className="text-red-700 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-[#20211F]/80 italic">“{t.quote}”</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: KITCHEN CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#DCD3C5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-[#20211F]">Kitchen Categories</h2>
                <p className="text-xs text-[#20211F]/65">
                  Customize descriptions, layout notes, and visibility for your 8 collections.
                </p>
              </div>
              <button
                type="button"
                disabled={savingCategory}
                onClick={() => void handleSeedDefaultCategories()}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.14em] hover:bg-[#B89B68] hover:text-[#20211F] transition-colors"
              >
                <Plus className="w-4 h-4" />
                {adminCategories.length === 0 ? 'Initialize Default 8 Categories' : 'Reset Defaults'}
              </button>
            </div>

            {editingCat && (
              <form
                onSubmit={handleSaveCategory}
                className="bg-white border border-[#20211F] p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl">Edit {editingCat.name}</h3>
                  <button
                    type="button"
                    onClick={() => setEditingCat(null)}
                    className="text-xs uppercase tracking-[0.14em] text-[#20211F]/70"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={editingCat.name}
                      onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                      Dimensions Note
                    </span>
                    <input
                      type="text"
                      value={editingCat.dimensionsNote}
                      onChange={(e) =>
                        setEditingCat({ ...editingCat, dimensionsNote: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                    />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Short Description
                  </span>
                  <input
                    type="text"
                    required
                    value={editingCat.shortDescription}
                    onChange={(e) =>
                      setEditingCat({ ...editingCat, shortDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                    Full Description
                  </span>
                  <textarea
                    rows={3}
                    required
                    value={editingCat.fullDescription}
                    onChange={(e) =>
                      setEditingCat({ ...editingCat, fullDescription: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                  />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={editingCat.isActive}
                    onChange={(e) =>
                      setEditingCat({ ...editingCat, isActive: e.target.checked })
                    }
                  />
                  <span>Visible on Public Site</span>
                </label>
                <button
                  type="submit"
                  disabled={savingCategory}
                  className="px-6 py-3 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.16em]"
                >
                  {savingCategory ? 'Saving...' : 'Save Category'}
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {adminCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white border border-[#DCD3C5] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-xl text-[#20211F]">{cat.name}</h3>
                      <span className="text-xs text-[#20211F]/60">
                        {cat.isActive ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                    <p className="text-xs text-[#967741]">{cat.dimensionsNote}</p>
                    <p className="text-sm text-[#20211F]/75">{cat.shortDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingCat(cat)}
                    className="self-start text-xs uppercase tracking-[0.14em] underline hover:text-[#967741]"
                  >
                    Edit Category
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: WEBSITE CONTENT & CONTACT */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-[#DCD3C5] p-7 sm:p-10 space-y-8"
          >
            <div className="space-y-1 border-b border-[#DCD3C5] pb-5">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#20211F]">
                Showroom Content &amp; Contact Information
              </h2>
              <p className="text-xs text-[#20211F]/65">
                Update verified Kanpur showroom contact details, WhatsApp number, map link, and
                editorial copy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Showroom Street Address
                </span>
                <input
                  type="text"
                  value={settingsForm.showroomAddress}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, showroomAddress: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  City &amp; State
                </span>
                <input
                  type="text"
                  value={settingsForm.cityRegion}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, cityRegion: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Phone Number (Display)
                </span>
                <input
                  type="text"
                  value={settingsForm.phoneDisplay}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  WhatsApp Number (Country code + digits, e.g. 9198XXXXXXXX)
                </span>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                  }
                  placeholder="91..."
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Showroom Email
                </span>
                <input
                  type="text"
                  value={settingsForm.emailAddress}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, emailAddress: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Opening Hours
                </span>
                <input
                  type="text"
                  value={settingsForm.openingHours}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, openingHours: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5 md:col-span-2">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Google Maps Link
                </span>
                <input
                  type="url"
                  value={settingsForm.googleMapsUrl}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, googleMapsUrl: e.target.value })
                  }
                  placeholder="https://maps.google.com/..."
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Instagram Profile URL
                </span>
                <input
                  type="url"
                  value={settingsForm.instagramUrl}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Facebook Page URL
                </span>
                <input
                  type="url"
                  value={settingsForm.facebookUrl}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, facebookUrl: e.target.value })
                  }
                  placeholder="https://facebook.com/..."
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>
            </div>

            <div className="space-y-5 pt-6 border-t border-[#DCD3C5]">
              <h3 className="font-serif text-xl text-[#20211F]">Homepage Editorial Copy</h3>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Hero Headline
                </span>
                <input
                  type="text"
                  value={settingsForm.heroHeadline}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Hero Subheading
                </span>
                <textarea
                  rows={2}
                  value={settingsForm.heroSubheading}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroSubheading: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs uppercase tracking-[0.12em] text-[#20211F]/70">
                  Brand Introduction Copy
                </span>
                <textarea
                  rows={3}
                  value={settingsForm.introBody}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, introBody: e.target.value })
                  }
                  className="w-full px-4 py-2.5 bg-[#F5F2EC]/55 border border-[#DCD3C5] text-sm"
                />
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingSettings}
                className="px-8 py-4 bg-[#20211F] text-[#F5F2EC] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#B89B68] hover:text-[#20211F] disabled:opacity-50 transition-colors"
              >
                {savingSettings ? 'Saving Changes...' : 'Save Showroom Settings'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
