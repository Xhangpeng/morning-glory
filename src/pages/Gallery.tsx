import { useEffect, useMemo, useState } from "react";
import { Camera, ChevronLeft, ChevronRight, Grid3X3, Sparkles, X, ZoomIn } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useReveal } from "@/hooks/useReveal";
import { subscribeGalleryItems } from "@/lib/adminContent";

type CategoryId = "all" | "campus" | "programs" | "events" | "recreation" | "community";

type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<CategoryId, "all">;
  categoryLabel: string;
  src: string;
  alt: string;
  featured?: boolean;
};

const asset = (name: string) => `/assets-images/${name}`;

const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "campus", label: "Campus" },
  { id: "programs", label: "Learning" },
  { id: "events", label: "Events" },
  { id: "recreation", label: "Trips" },
  { id: "community", label: "Community" },
];

const GALLERY_ITEMS: GalleryItem[] = [
  { id: "campus-01", title: "School Building", category: "campus", categoryLabel: "Campus", src: asset("school-photo.jpg"), alt: "Morning Glory Secondary School building", featured: true },
  { id: "events-01", title: "Prize Distribution Day", category: "events", categoryLabel: "Events", src: asset("cover-+-gal-again.jpg"), alt: "Morning Glory Secondary School prize distribution day group", featured: true },
  { id: "events-02", title: "Award Ceremony", category: "events", categoryLabel: "Events", src: asset("cover-+-gallery.jpg"), alt: "Award ceremony at Morning Glory Secondary School", featured: true },
  { id: "recreation-01", title: "Educational Tour", category: "recreation", categoryLabel: "Trips", src: asset("tour-+-can-be-cover-photo.jpg"), alt: "Morning Glory Secondary School educational tour group", featured: true },
  { id: "events-03", title: "Stage Celebration", category: "events", categoryLabel: "Events", src: asset("cover-and-gal-more.jpg"), alt: "Students and guests on stage during a school celebration" },
  { id: "program-01", title: "Hotel Management", category: "programs", categoryLabel: "Learning", src: asset("hotel-management.png"), alt: "Hotel Management faculty at Morning Glory Secondary School" },
  { id: "program-01b", title: "Computer Lab", category: "programs", categoryLabel: "Learning", src: asset("computer-lab.jpeg"), alt: "Computer lab at Morning Glory Secondary School" },
  { id: "program-01c", title: "Education Faculty", category: "programs", categoryLabel: "Learning", src: asset("education-faculty.png"), alt: "Education faculty at Morning Glory Secondary School" },
  { id: "program-01d", title: "Law Faculty", category: "programs", categoryLabel: "Learning", src: asset("law-faculty.png"), alt: "Law faculty at Morning Glory Secondary School" },
  { id: "program-02", title: "Hands-on Project", category: "programs", categoryLabel: "Learning", src: asset("gal-and-project.jpg"), alt: "Student working on a hands-on project activity" },
  { id: "events-04", title: "Prize Day Banner", category: "events", categoryLabel: "Events", src: asset("gal10.jpg"), alt: "Prize distribution and parents day banner at Morning Glory Secondary School" },
  { id: "events-05", title: "Children's Performance", category: "events", categoryLabel: "Events", src: asset("gal11.jpg"), alt: "Young students performing during a school program" },
  { id: "events-06", title: "Book Prize Moment", category: "events", categoryLabel: "Events", src: asset("gal12.jpg"), alt: "Students receiving books and prizes from teachers" },
  { id: "events-07", title: "Academic Recognition", category: "events", categoryLabel: "Events", src: asset("gal13.jpg"), alt: "Students receiving academic recognition with teachers" },
  { id: "program-03", title: "Peace Day Artwork", category: "programs", categoryLabel: "Learning", src: asset("gal14.jpg"), alt: "Student artwork for World Peace Day" },
  { id: "program-04", title: "Nepal Culture Artwork", category: "programs", categoryLabel: "Learning", src: asset("gal15.jpg"), alt: "Student artwork showing Nepali culture and civic life" },
  { id: "events-08", title: "Trophy Table", category: "events", categoryLabel: "Events", src: asset("gal16.jpg"), alt: "Trophies arranged for a school prize event" },
  { id: "events-09", title: "Student Speech", category: "events", categoryLabel: "Events", src: asset("gal2.jpg"), alt: "Student speaking at a school program" },
  { id: "community-01", title: "Cultural Group", category: "community", categoryLabel: "Community", src: asset("gal3.jpg"), alt: "Teachers and students in cultural dress during a school event" },
  { id: "community-02", title: "Teachers Group", category: "community", categoryLabel: "Community", src: asset("gal4.jpg"), alt: "Teachers and staff group at Morning Glory Secondary School" },
  { id: "events-10", title: "Young Speaker", category: "events", categoryLabel: "Events", src: asset("gal5.jpg"), alt: "Young student speaking on stage during a school program" },
  { id: "events-11", title: "Welcome Orientation", category: "events", categoryLabel: "Events", src: asset("gal6.jpg"), alt: "Welcome orientation program at Morning Glory Secondary School" },
  { id: "program-05", title: "Student Art Display", category: "programs", categoryLabel: "Learning", src: asset("gal7.jpg"), alt: "Students holding their artwork in class" },
  { id: "events-12", title: "Orientation Hall", category: "events", categoryLabel: "Events", src: asset("gal8.jpg"), alt: "Students and guardians seated during an orientation program" },
  { id: "events-13", title: "Award Presentation", category: "events", categoryLabel: "Events", src: asset("gal9.jpg"), alt: "Award presentation on stage" },
  { id: "program-06", title: "Tree Plantation", category: "programs", categoryLabel: "Learning", src: asset("gal-1.jpg"), alt: "Tree plantation activity at Morning Glory Secondary School" },
  { id: "recreation-02", title: "Educational Visit", category: "recreation", categoryLabel: "Trips", src: asset("tour-+.jpg"), alt: "Morning Glory Secondary School students on an educational visit" },
];

const INITIAL_VISIBLE_COUNT = 24;
const LOAD_BATCH_SIZE = 12;

const TILE_HEIGHTS = [
  "h-[230px] sm:h-[330px] lg:h-[420px]",
  "h-[215px] sm:h-[300px] lg:h-[360px]",
  "h-[205px] sm:h-[270px] lg:h-[305px]",
  "h-[225px] sm:h-[315px] lg:h-[390px]",
  "h-[210px] sm:h-[285px] lg:h-[330px]",
  "h-[240px] sm:h-[340px] lg:h-[440px]",
  "h-[215px] sm:h-[300px] lg:h-[350px]",
  "h-[235px] sm:h-[330px] lg:h-[405px]",
];

function getCategoryCount(id: CategoryId, items: GalleryItem[]) {
  if (id === "all") return items.length;
  return items.filter((item) => item.category === id).length;
}

function GalleryTile({ item, index, onSelect }: { item: GalleryItem; index: number; onSelect: (item: GalleryItem) => void }) {
  const height = TILE_HEIGHTS[index % TILE_HEIGHTS.length];
  const isProgramImage = item.category === "programs";

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`${height} mb-3 sm:mb-5 block w-full break-inside-avoid group relative overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[30px] text-left soft-frame bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-offset-2`}
      style={{
        borderColor: "rgba(255,209,25,0.24)",
        backgroundImage: `linear-gradient(135deg, rgba(6,43,104,0.18), rgba(255,209,25,0.12)), url(${item.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      aria-label={`Open ${item.title} in gallery viewer`}
    >
      <img
        src={item.src}
        alt={item.alt}
        className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${isProgramImage ? "object-contain" : "object-cover"}`}
        loading={index < INITIAL_VISIBLE_COUNT ? "eager" : "lazy"}
        decoding="async"
        style={{ height: "100%", width: "100%", objectFit: isProgramImage ? "contain" : "cover" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,32,24,0.9)] via-[rgba(6,32,24,0.08)] to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
      <div className="absolute left-3 top-3 rounded-full px-3 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em]" style={{ background: "rgba(232,248,255,0.95)", color: "var(--color-forest-deep)" }}>
        {item.categoryLabel}
      </div>
      <div className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-black/35 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 sm:scale-90">
        <ZoomIn size={18} />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <div className="display-serif text-[19px] sm:text-[23px] lg:text-[24px] leading-none drop-shadow-sm" style={{ color: "var(--color-parchment)" }}>{item.title}</div>
        <div className="mt-2 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0" style={{ color: "var(--color-brass)" }}>
          Zoom Photo <ZoomIn size={13} />
        </div>
      </div>
    </button>
  );
}

function GalleryLightbox({ items, selectedIndex, onClose, onSelect }: { items: GalleryItem[]; selectedIndex: number | null; onClose: () => void; onSelect: (index: number) => void }) {
  const currentItem = selectedIndex === null ? null : items[selectedIndex];

  if (!currentItem || selectedIndex === null) return null;

  const goPrevious = () => onSelect((selectedIndex - 1 + items.length) % items.length);
  const goNext = () => onSelect((selectedIndex + 1) % items.length);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(3,18,14,0.94)] px-3 py-4 sm:px-6 sm:py-6" role="dialog" aria-modal="true" aria-label={`${currentItem.title} gallery viewer`}>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white shadow-xl backdrop-blur-md transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Close gallery viewer"
      >
        <X size={22} />
      </button>

      <button
        type="button"
        onClick={goPrevious}
        className="absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white shadow-xl backdrop-blur-md transition hover:bg-white/20 sm:left-6 sm:h-14 sm:w-14 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Previous image"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        type="button"
        onClick={goNext}
        className="absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white shadow-xl backdrop-blur-md transition hover:bg-white/20 sm:right-6 sm:h-14 sm:w-14 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Next image"
      >
        <ChevronRight size={28} />
      </button>

      <div className="relative flex h-full w-full max-w-[1240px] flex-col items-center justify-center gap-4 pt-9 sm:pt-8">
        <div className="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-[26px] border border-white/15 bg-black/35 shadow-2xl">
          <img src={currentItem.src} alt={currentItem.alt} className="max-h-full max-w-full object-contain" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent px-5 pb-5 pt-20 sm:px-8 sm:pb-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--color-brass)" }}>{currentItem.categoryLabel}</div>
            <div className="display-serif mt-1 text-[28px] leading-none text-white sm:text-[40px]">{currentItem.title}</div>
          </div>
        </div>

        <div className="w-full rounded-2xl border border-white/10 bg-black/25 p-2 backdrop-blur-md">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="Gallery thumbnails">
            {items.map((item, index) => {
              const active = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(index)}
                  className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-28"
                  style={{ borderColor: active ? "var(--color-brass)" : "rgba(255,255,255,0.18)", opacity: active ? 1 : 0.72 }}
                  aria-label={`Go to image ${index + 1}: ${item.title}`}
                >
                  <img src={item.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  {active && <span className="absolute inset-0 ring-2 ring-inset" style={{ boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.55)" }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  useReveal();
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [managedItems, setManagedItems] = useState<GalleryItem[]>([]);

  useEffect(() => subscribeGalleryItems(setManagedItems), []);

  const galleryItems = useMemo(() => [...managedItems, ...GALLERY_ITEMS], [managedItems]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, galleryItems]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const remainingCount = Math.max(filteredItems.length - visibleItems.length, 0);
  const nextBatchCount = Math.min(LOAD_BATCH_SIZE, remainingCount);
  const heroImages = galleryItems.filter((item) => item.featured).slice(0, 4);

  const openLightbox = (item: GalleryItem, collection: GalleryItem[]) => {
    const index = collection.findIndex((entry) => entry.id === item.id);
    setLightboxItems(collection);
    setSelectedIndex(index >= 0 ? index : 0);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    setLightboxItems([]);
  };

  const changeCategory = (id: CategoryId) => {
    setActiveCategory(id);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    closeLightbox();
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") setSelectedIndex((index) => (index === null ? index : (index - 1 + lightboxItems.length) % lightboxItems.length));
      if (event.key === "ArrowRight") setSelectedIndex((index) => (index === null ? index : (index + 1) % lightboxItems.length));
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, lightboxItems.length]);

  return (
    <div className="min-h-screen paper-texture" style={{ background: "var(--color-parchment)", color: "var(--color-ink)" }}>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden pt-10 sm:pt-16 lg:pt-24 pb-8 sm:pb-10">
          <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(circle at 20% 20%, rgba(255,209,25,0.18) 0%, transparent 30%), linear-gradient(180deg, rgba(232,248,255,1) 0%, rgba(198,235,248,0.45) 100%)" }} />
          <div className="container relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 reveal">
                <div className="gold-rule mb-4">Gallery</div>
                <h1 className="display-serif h-display max-w-3xl" style={{ color: "var(--color-forest-deep)" }}>
                  Life at Morning Glory
                </h1>
                <p className="mt-5 max-w-xl text-[16px] sm:text-[18px] leading-relaxed" style={{ color: "var(--color-ink-soft)" }}>
                  Real smiles, school pride, practical learning, trips, events, community moments, and everyday student life.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em]" style={{ color: "var(--color-forest-deep)", border: "1px solid var(--color-parchment-deep)" }}>
                    <Camera size={15} style={{ color: "var(--color-brass-deep)" }} />
                    {galleryItems.length} Photos
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.16em]" style={{ background: "var(--color-forest-deep)", color: "var(--color-parchment)" }}>
                    <Sparkles size={15} style={{ color: "var(--color-brass)" }} />
                    Student Life
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 reveal" style={{ transitionDelay: "80ms" }}>
                <div className="grid grid-cols-6 auto-rows-[96px] min-[420px]:auto-rows-[112px] sm:auto-rows-[135px] lg:auto-rows-[150px] gap-3 sm:gap-4">
                  {heroImages.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openLightbox(item, galleryItems)}
                      className={`${index === 0 ? "col-span-6 sm:col-span-3 row-span-2 sm:row-span-3" : "col-span-6 sm:col-span-3 row-span-1"} group relative overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[28px] soft-frame bg-white text-left transition-transform duration-300 hover:-translate-y-1`}
                      style={{
                        borderColor: "rgba(255,209,25,0.28)",
                        backgroundImage: `linear-gradient(135deg, rgba(6,43,104,0.18), rgba(255,209,25,0.12)), url(${item.src})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      aria-label={`Open ${item.title} in gallery viewer`}
                    >
                      <img src={item.src} alt={item.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ height: "100%", width: "100%", objectFit: "cover" }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,32,24,0.84)] via-transparent to-transparent" />
                      <div className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/35 bg-black/35 text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                        <ZoomIn size={18} />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "var(--color-brass)" }}>{item.categoryLabel}</div>
                        <div className="display-serif mt-1 text-[23px] sm:text-[25px] leading-none" style={{ color: "var(--color-parchment)" }}>{item.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sticky top-[72px] z-30 border-y backdrop-blur-xl" style={{ background: "rgba(232,248,255,0.88)", borderColor: "var(--color-parchment-deep)" }}>
          <div className="container py-4">
            <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
              {CATEGORIES.map((category) => {
                const active = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => changeCategory(category.id)}
                    className="press shrink-0 rounded-full px-4 py-2.5 text-[12px] sm:text-[13px] font-semibold transition-all duration-200"
                    style={{
                      background: active ? "var(--color-forest-deep)" : "#fff",
                      color: active ? "var(--color-parchment)" : "var(--color-forest-deep)",
                      border: active ? "1px solid var(--color-forest-deep)" : "1px solid var(--color-parchment-deep)",
                    }}
                  >
                    {category.label} <span style={{ opacity: 0.65 }}>({getCategoryCount(category.id, galleryItems)})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-8 sm:py-10 lg:py-12">
          <div className="container">
            <div className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 reveal">
              <div>
                <div className="eyebrow">Explore Photos</div>
                <h2 className="display-serif text-[28px] sm:text-[40px] leading-tight" style={{ color: "var(--color-forest-deep)" }}>
                  {activeCategory === "all" ? "Beautiful School Moments" : `${CATEGORIES.find((category) => category.id === activeCategory)?.label} Moments`}
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: "var(--color-forest-deep)", border: "1px solid var(--color-parchment-deep)" }}>
                <Grid3X3 size={15} style={{ color: "var(--color-brass-deep)" }} />
                Showing {visibleItems.length} of {filteredItems.length}
              </div>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-5 [column-fill:_balance]">
              {visibleItems.map((item, index) => (
                <GalleryTile key={item.id} item={item} index={index} onSelect={(selected) => openLightbox(selected, filteredItems)} />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="mt-7 sm:mt-9 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => Math.min(count + LOAD_BATCH_SIZE, filteredItems.length))}
                  className="pill-btn inline-flex items-center gap-2 px-6 py-3 text-[12px] sm:text-[13px] font-semibold uppercase"
                  style={{ background: "var(--color-brass)", color: "var(--color-forest-deep)", letterSpacing: "0.14em" }}
                >
                  <Grid3X3 size={16} />
                  Load {nextBatchCount} More {nextBatchCount === 1 ? "Photo" : "Photos"}
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <GalleryLightbox items={lightboxItems} selectedIndex={selectedIndex} onClose={closeLightbox} onSelect={setSelectedIndex} />

      <SiteFooter />
    </div>
  );
}
