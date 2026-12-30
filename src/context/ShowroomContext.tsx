import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { DEFAULT_KITCHEN_CATEGORIES, DEFAULT_SITE_SETTINGS } from '../data/defaults';
import type {
  KitchenCategoryRecord,
  ProjectRecord,
  SiteSettingsRecord,
  TestimonialRecord,
} from '../types';

interface ShowroomContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  siteSettings: SiteSettingsRecord;
  kitchenCategories: KitchenCategoryRecord[];
  projects: ProjectRecord[];
  testimonials: TestimonialRecord[];
  loadingPublic: boolean;
  refreshPublicData: () => Promise<void>;
  mediaCache: Record<string, string>;
  loadMediaDataUrl: (mediaRef: string) => Promise<string | null>;
}

const ShowroomContext = createContext<ShowroomContextValue | null>(null);

export function ShowroomProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [siteSettings, setSiteSettings] = useState<SiteSettingsRecord>(DEFAULT_SITE_SETTINGS);
  const [kitchenCategories, setKitchenCategories] = useState<KitchenCategoryRecord[]>(
    DEFAULT_KITCHEN_CATEGORIES
  );
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [loadingPublic, setLoadingPublic] = useState(true);
  const [mediaCache, setMediaCache] = useState<Record<string, string>>({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      if (currentUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  const loadMediaDataUrl = useCallback(
    async (mediaRef: string): Promise<string | null> => {
      if (!mediaRef.startsWith('media:')) {
        return mediaRef;
      }
      const mediaId = mediaRef.replace('media:', '');
      if (mediaCache[mediaRef]) {
        return mediaCache[mediaRef];
      }
      try {
        const snap = await getDoc(doc(db, 'projectMedia', mediaId));
        if (snap.exists()) {
          const dataUrl = snap.data().dataUrl as string;
          setMediaCache((prev) => ({ ...prev, [mediaRef]: dataUrl }));
          return dataUrl;
        }
      } catch (err) {
        console.warn('Could not load media item', mediaId, err);
      }
      return null;
    },
    [mediaCache]
  );

  const refreshPublicData = useCallback(async () => {
    setLoadingPublic(true);
    try {
      const [settingsRes, categoriesRes, projectsRes, testimonialsRes] = await Promise.allSettled([
        getDoc(doc(db, 'siteSettings', 'main')),
        getDocs(
          query(
            collection(db, 'kitchenCategories'),
            where('isActive', '==', true),
            limit(20)
          )
        ),
        getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(24))),
        getDocs(
          query(
            collection(db, 'testimonials'),
            where('published', '==', true),
            limit(20)
          )
        ),
      ]);

      if (settingsRes.status === 'fulfilled' && settingsRes.value.exists()) {
        const data = settingsRes.value.data() as Partial<SiteSettingsRecord>;
        const phoneDisplay =
          !data.phoneDisplay || data.phoneDisplay.toLowerCase().includes('pending configuration')
            ? DEFAULT_SITE_SETTINGS.phoneDisplay
            : data.phoneDisplay;
        const whatsappNumber =
          !data.whatsappNumber || !data.whatsappNumber.trim()
            ? DEFAULT_SITE_SETTINGS.whatsappNumber
            : data.whatsappNumber;
        setSiteSettings({ ...DEFAULT_SITE_SETTINGS, ...data, phoneDisplay, whatsappNumber });
      }

      if (categoriesRes.status === 'fulfilled' && !categoriesRes.value.empty) {
        const cats = categoriesRes.value.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<KitchenCategoryRecord, 'id'>) }))
          .sort((a, b) => (a.sortOrder ?? 99) - (b.sortOrder ?? 99));
        setKitchenCategories(cats);
      } else {
        setKitchenCategories(DEFAULT_KITCHEN_CATEGORIES);
      }

      if (projectsRes.status === 'fulfilled') {
        const loadedProjects = projectsRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ProjectRecord, 'id'>),
        }));
        setProjects(loadedProjects);

        // Preload primary media refs
        const mediaRefs = new Set<string>();
        loadedProjects.forEach((p) => {
          p.imageUrls?.forEach((url) => {
            if (url.startsWith('media:')) mediaRefs.add(url);
          });
        });
        await Promise.all(Array.from(mediaRefs).map((ref) => loadMediaDataUrl(ref)));
      } else if (projectsRes.status === 'rejected') {
        console.warn('Projects query fallback:', projectsRes.reason);
      }

      if (testimonialsRes.status === 'fulfilled') {
        const loadedTestimonials = testimonialsRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TestimonialRecord, 'id'>),
        }));
        setTestimonials(loadedTestimonials);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'publicShowroom');
    } finally {
      setLoadingPublic(false);
    }
  }, [loadMediaDataUrl]);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <ShowroomContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        signInWithGoogle,
        signOutUser,
        siteSettings,
        kitchenCategories,
        projects,
        testimonials,
        loadingPublic,
        refreshPublicData,
        mediaCache,
        loadMediaDataUrl,
      }}
    >
      {children}
    </ShowroomContext.Provider>
  );
}

export function useShowroom() {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error('useShowroom must be used inside ShowroomProvider');
  }
  return ctx;
}
