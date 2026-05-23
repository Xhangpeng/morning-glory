import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import type { Unsubscribe } from "firebase/firestore";
import { deleteObject, getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, db, storage } from "@/lib/firebase";

export type NoticeCategory = "general" | "exams" | "academic" | "events";
export type GalleryCategory = "campus" | "programs" | "events" | "recreation" | "community";

export type NoticeItem = {
  id: string;
  title: string;
  date: string;
  category: NoticeCategory;
  description: string;
  isNew?: boolean;
  fullContent?: string;
  popupStartDate?: string;
  popupEndDate?: string;
  imageSrc?: string;
  imageStoragePath?: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  src: string;
  alt: string;
  featured?: boolean;
  storagePath?: string;
};

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  campus: "Campus",
  programs: "Learning",
  events: "Events",
  recreation: "Trips",
  community: "Community",
};

const noticesCollection = "notices";
const galleryCollection = "gallery";
const localNoticesKey = "MGSS-local-notices";
const localGalleryKey = "MGSS-local-gallery";
const localChangeEvent = "MGSS-local-cms-change";
const useSupabaseStorage = import.meta.env.VITE_USE_SUPABASE_STORAGE === "true";

type AdminContentOptions = {
  local?: boolean;
};

type LocalGalleryItem = GalleryItem & {
  createdAt?: string;
  updatedAt?: string;
};

const noticeCategoryValues: NoticeCategory[] = ["general", "exams", "academic", "events"];
const galleryCategoryValues = Object.keys(galleryCategoryLabels) as GalleryCategory[];

function requireDb() {
  if (!db) throw new Error("Firebase is not configured.");
  return db;
}

function requireStorage() {
  if (!storage) throw new Error("Firebase Storage is not configured.");
  return storage;
}

async function uploadImageWithSupabaseApi(file: File, folder: "gallery" | "notices") {
  const token = await auth?.currentUser?.getIdToken();
  if (!token) throw new Error("Sign in with the admin Google account before uploading images.");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const response = await fetch("/api/upload-image", {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(typeof payload.error === "string" ? payload.error : "Image upload failed.");
  }

  return {
    src: String(payload.src ?? ""),
    storagePath: String(payload.storagePath ?? ""),
  };
}

function cleanFileName(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function hasLocalStorage() {
  if (typeof window === "undefined") return false;

  try {
    const testKey = "MGSS-local-storage-test";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

function readLocalJson<T>(key: string, fallback: T): T {
  if (!hasLocalStorage()) return fallback;

  try {
    const value = window.localStorage.getItem(key);
    if (!value) return fallback;
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function readLocalArray<T>(key: string): T[] {
  const value = readLocalJson<unknown>(key, []);
  return Array.isArray(value) ? (value as T[]) : [];
}

function writeLocalJson<T>(key: string, value: T) {
  if (!hasLocalStorage()) {
    throw new Error("Local browser storage is not available.");
  }

  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(localChangeEvent));
}

function normalizeNoticeCategory(value: unknown): NoticeCategory {
  return noticeCategoryValues.includes(value as NoticeCategory) ? (value as NoticeCategory) : "general";
}

function normalizeGalleryCategory(value: unknown): GalleryCategory {
  return galleryCategoryValues.includes(value as GalleryCategory) ? (value as GalleryCategory) : "campus";
}

function readLocalNotices() {
  return readLocalArray<NoticeItem>(localNoticesKey)
    .map((notice) => ({
      id: String(notice.id ?? ""),
      title: String(notice.title ?? ""),
      date: String(notice.date ?? ""),
      category: normalizeNoticeCategory(notice.category),
      description: String(notice.description ?? ""),
      isNew: Boolean(notice.isNew),
      fullContent: notice.fullContent ? String(notice.fullContent) : "",
      popupStartDate: notice.popupStartDate ? String(notice.popupStartDate) : "",
      popupEndDate: notice.popupEndDate ? String(notice.popupEndDate) : "",
      imageSrc: notice.imageSrc ? String(notice.imageSrc) : "",
      imageStoragePath: notice.imageStoragePath ? String(notice.imageStoragePath) : "",
    }))
    .filter((notice) => notice.id && notice.title)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function readLocalGalleryItems() {
  return readLocalArray<LocalGalleryItem>(localGalleryKey)
    .map((item) => {
      const category = normalizeGalleryCategory(item.category);
      return {
        id: String(item.id ?? ""),
        title: String(item.title ?? "Gallery image"),
        category,
        categoryLabel: String(item.categoryLabel ?? galleryCategoryLabels[category]),
        src: String(item.src ?? ""),
        alt: String(item.alt ?? item.title ?? "Morning Glory Secondary School gallery image"),
        featured: Boolean(item.featured),
        storagePath: item.storagePath ? String(item.storagePath) : undefined,
        createdAt: item.createdAt ? String(item.createdAt) : "",
        updatedAt: item.updatedAt ? String(item.updatedAt) : "",
      };
    })
    .filter((item) => item.id && item.src)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function subscribeLocal<T>(loadItems: () => T[], onData: (items: T[]) => void): Unsubscribe {
  if (typeof window === "undefined") {
    onData([]);
    return () => undefined;
  }

  const emit = () => onData(loadItems());
  emit();

  window.addEventListener("storage", emit);
  window.addEventListener(localChangeEvent, emit);

  return () => {
    window.removeEventListener("storage", emit);
    window.removeEventListener(localChangeEvent, emit);
  };
}

function createLocalId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read the selected image."));
    };
    reader.readAsDataURL(file);
  });
}

function extensionFromMimeType(type: string) {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  return "jpg";
}

async function uploadDataUrlToStorage(src: string, pathPrefix: string, id: string) {
  if (!src.startsWith("data:")) return { src, storagePath: "" };

  if (useSupabaseStorage) {
    const response = await fetch(src);
    const blob = await response.blob();
    const file = new File([blob], `${cleanFileName(id)}.${extensionFromMimeType(blob.type)}`, {
      type: blob.type || "image/jpeg",
    });
    return uploadImageWithSupabaseApi(file, pathPrefix === "notices" ? "notices" : "gallery");
  }

  const bucket = requireStorage();
  const response = await fetch(src);
  const blob = await response.blob();
  const storagePath = `${pathPrefix}/${Date.now()}-${cleanFileName(id)}.${extensionFromMimeType(blob.type)}`;
  const imageRef = ref(bucket, storagePath);
  await uploadBytes(imageRef, blob, { contentType: blob.type || "image/jpeg" });

  return {
    src: await getDownloadURL(imageRef),
    storagePath,
  };
}

function saveLocalNotice(input: Omit<NoticeItem, "id"> & { id?: string }) {
  const notices = readLocalNotices();
  const id = input.id || createLocalId("notice");
  const payload: NoticeItem = {
    id,
    title: input.title.trim(),
    date: input.date,
    category: input.category,
    description: input.description.trim(),
    isNew: Boolean(input.isNew),
    fullContent: input.fullContent?.trim() ?? "",
    popupStartDate: input.popupStartDate?.trim() ?? "",
    popupEndDate: input.popupEndDate?.trim() ?? "",
    imageSrc: input.imageSrc?.trim() ?? "",
    imageStoragePath: input.imageStoragePath?.trim() ?? "",
  };

  const nextNotices = input.id
    ? notices.map((notice) => (notice.id === input.id ? payload : notice))
    : [payload, ...notices];

  writeLocalJson(localNoticesKey, nextNotices);
  return id;
}

export function getLocalContentCounts() {
  return {
    notices: readLocalNotices().length,
    gallery: readLocalGalleryItems().length,
  };
}

export async function migrateLocalContentToFirebase() {
  const firestore = requireDb();
  if (!useSupabaseStorage) requireStorage();

  const localNotices = readLocalNotices();
  const localGallery = readLocalGalleryItems();

  for (const notice of localNotices) {
    const uploadedNoticeImage = notice.imageSrc
      ? await uploadDataUrlToStorage(notice.imageSrc, "notices", notice.id)
      : { src: "", storagePath: "" };

    await setDoc(doc(firestore, noticesCollection, notice.id), {
      title: notice.title.trim(),
      date: notice.date,
      category: notice.category,
      description: notice.description.trim(),
      isNew: Boolean(notice.isNew),
      fullContent: notice.fullContent?.trim() ?? "",
      popupStartDate: notice.popupStartDate?.trim() ?? "",
      popupEndDate: notice.popupEndDate?.trim() ?? "",
      imageSrc: uploadedNoticeImage.src || notice.imageSrc || "",
      imageStoragePath: uploadedNoticeImage.storagePath || notice.imageStoragePath || "",
      migratedFromLocal: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const item of localGallery) {
    const uploadedGalleryImage = await uploadDataUrlToStorage(item.src, "gallery", item.id);
    await setDoc(doc(firestore, galleryCollection, item.id), {
      title: item.title.trim(),
      category: item.category,
      categoryLabel: item.categoryLabel,
      alt: item.alt.trim() || item.title.trim(),
      featured: Boolean(item.featured),
      src: uploadedGalleryImage.src || item.src,
      storagePath: uploadedGalleryImage.storagePath || item.storagePath || "",
      migratedFromLocal: true,
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: serverTimestamp(),
    });
  }

  if (hasLocalStorage()) {
    window.localStorage.removeItem(localNoticesKey);
    window.localStorage.removeItem(localGalleryKey);
    window.dispatchEvent(new Event(localChangeEvent));
  }

  return {
    notices: localNotices.length,
    gallery: localGallery.length,
  };
}

async function uploadLocalGalleryImage(file: File, input: Omit<GalleryItem, "id" | "src" | "storagePath">) {
  const src = await fileToDataUrl(file);
  const now = new Date().toISOString();
  const id = createLocalId("gallery");
  const item: LocalGalleryItem = {
    id,
    title: input.title.trim(),
    category: input.category,
    categoryLabel: input.categoryLabel,
    alt: input.alt.trim() || input.title.trim(),
    featured: Boolean(input.featured),
    src,
    createdAt: now,
    updatedAt: now,
  };

  writeLocalJson(localGalleryKey, [item, ...readLocalGalleryItems()]);
  return id;
}

export function subscribeNotices(
  onData: (items: NoticeItem[]) => void,
  onError?: (error: Error) => void,
  options: AdminContentOptions = {},
): Unsubscribe {
  if (!db || options.local) {
    return subscribeLocal(readLocalNotices, onData);
  }

  const noticeQuery = query(collection(db, noticesCollection), orderBy("date", "desc"));

  return onSnapshot(
    noticeQuery,
    (snapshot) => {
      onData(
        snapshot.docs.map((noticeDoc) => {
          const data = noticeDoc.data();
          return {
            id: noticeDoc.id,
            title: String(data.title ?? ""),
            date: String(data.date ?? ""),
            category: (data.category ?? "general") as NoticeCategory,
            description: String(data.description ?? ""),
            isNew: Boolean(data.isNew),
            fullContent: data.fullContent ? String(data.fullContent) : "",
            popupStartDate: data.popupStartDate ? String(data.popupStartDate) : "",
            popupEndDate: data.popupEndDate ? String(data.popupEndDate) : "",
            imageSrc: data.imageSrc ? String(data.imageSrc) : "",
            imageStoragePath: data.imageStoragePath ? String(data.imageStoragePath) : "",
          };
        }),
      );
    },
    (error) => onError?.(error),
  );
}

export function subscribeGalleryItems(
  onData: (items: GalleryItem[]) => void,
  onError?: (error: Error) => void,
  options: AdminContentOptions = {},
): Unsubscribe {
  if (!db || options.local) {
    return subscribeLocal(readLocalGalleryItems, onData);
  }

  const galleryQuery = query(collection(db, galleryCollection), orderBy("createdAt", "desc"));

  return onSnapshot(
    galleryQuery,
    (snapshot) => {
      onData(
        snapshot.docs.map((galleryDoc) => {
          const data = galleryDoc.data();
          const category = (data.category ?? "campus") as GalleryCategory;
          return {
            id: galleryDoc.id,
            title: String(data.title ?? "Gallery image"),
            category,
            categoryLabel: String(data.categoryLabel ?? galleryCategoryLabels[category]),
            src: String(data.src ?? ""),
            alt: String(data.alt ?? data.title ?? "Morning Glory Secondary School gallery image"),
            featured: Boolean(data.featured),
            storagePath: data.storagePath ? String(data.storagePath) : undefined,
          };
        }).filter((item) => item.src),
      );
    },
    (error) => onError?.(error),
  );
}

export async function saveNotice(input: Omit<NoticeItem, "id"> & { id?: string }, options: AdminContentOptions = {}) {
  if (!db || options.local) return saveLocalNotice(input);

  const firestore = requireDb();
  const payload: Record<string, unknown> = {
    title: input.title.trim(),
    date: input.date,
    category: input.category,
    description: input.description.trim(),
    isNew: Boolean(input.isNew),
    fullContent: input.fullContent?.trim() ?? "",
    popupStartDate: input.popupStartDate?.trim() ?? "",
    popupEndDate: input.popupEndDate?.trim() ?? "",
    imageSrc: input.imageSrc?.trim() ?? "",
    imageStoragePath: input.imageStoragePath?.trim() ?? "",
    updatedAt: serverTimestamp(),
  };

  if (input.id) {
    await setDoc(doc(firestore, noticesCollection, input.id), payload, { merge: true });
    return input.id;
  }

  payload.createdAt = serverTimestamp();
  const created = await addDoc(collection(firestore, noticesCollection), payload);
  return created.id;
}

export async function uploadNoticeImage(file: File, options: AdminContentOptions = {}) {
  if (options.local || !db) {
    return {
      src: await fileToDataUrl(file),
      storagePath: "",
    };
  }

  if (useSupabaseStorage) return uploadImageWithSupabaseApi(file, "notices");

  if (!storage) {
    return {
      src: await fileToDataUrl(file),
      storagePath: "",
    };
  }

  const bucket = requireStorage();
  const storagePath = `notices/${Date.now()}-${cleanFileName(file.name)}`;
  const imageRef = ref(bucket, storagePath);
  await uploadBytes(imageRef, file, { contentType: file.type });
  return {
    src: await getDownloadURL(imageRef),
    storagePath,
  };
}

export async function deleteNotice(id: string, options: AdminContentOptions = {}) {
  if (!db || options.local) {
    writeLocalJson(localNoticesKey, readLocalNotices().filter((notice) => notice.id !== id));
    return;
  }

  await deleteDoc(doc(requireDb(), noticesCollection, id));
}

export async function uploadGalleryImage(
  file: File,
  input: Omit<GalleryItem, "id" | "src" | "storagePath">,
  options: AdminContentOptions = {},
) {
  if (!db || options.local) return uploadLocalGalleryImage(file, input);

  const firestore = requireDb();
  const uploaded = useSupabaseStorage
    ? await uploadImageWithSupabaseApi(file, "gallery")
    : await (async () => {
        const bucket = requireStorage();
        const storagePath = `gallery/${Date.now()}-${cleanFileName(file.name)}`;
        const imageRef = ref(bucket, storagePath);
        await uploadBytes(imageRef, file, { contentType: file.type });
        return {
          src: await getDownloadURL(imageRef),
          storagePath,
        };
      })();

  const created = await addDoc(collection(firestore, galleryCollection), {
    title: input.title.trim(),
    category: input.category,
    categoryLabel: input.categoryLabel,
    alt: input.alt.trim() || input.title.trim(),
    featured: Boolean(input.featured),
    src: uploaded.src,
    storagePath: uploaded.storagePath,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return created.id;
}

export async function updateGalleryItem(input: GalleryItem, options: AdminContentOptions = {}) {
  if (!db || options.local) {
    const now = new Date().toISOString();
    writeLocalJson(
      localGalleryKey,
      readLocalGalleryItems().map((item) =>
        item.id === input.id
          ? {
              ...item,
              title: input.title.trim(),
              category: input.category,
              categoryLabel: input.categoryLabel,
              alt: input.alt.trim() || input.title.trim(),
              featured: Boolean(input.featured),
              updatedAt: now,
            }
          : item,
      ),
    );
    return;
  }

  await updateDoc(doc(requireDb(), galleryCollection, input.id), {
    title: input.title.trim(),
    category: input.category,
    categoryLabel: input.categoryLabel,
    alt: input.alt.trim() || input.title.trim(),
    featured: Boolean(input.featured),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteGalleryItem(item: GalleryItem, options: AdminContentOptions = {}) {
  if (!db || options.local) {
    writeLocalJson(localGalleryKey, readLocalGalleryItems().filter((entry) => entry.id !== item.id));
    return;
  }

  await deleteDoc(doc(requireDb(), galleryCollection, item.id));
  if (item.storagePath && storage && !item.storagePath.startsWith("supabase://")) {
    await deleteObject(ref(storage, item.storagePath)).catch(() => undefined);
  }
}
