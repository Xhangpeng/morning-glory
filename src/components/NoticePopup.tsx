import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { subscribeNotices, type NoticeItem } from "@/lib/adminContent";
import { activeNotices, currentNotice } from "@/lib/currentNotice";

function todayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function isPopupActive(notice: NoticeItem, today = todayDateKey()) {
  if (!notice.popupStartDate || !notice.popupEndDate) return false;
  return notice.popupStartDate <= today && today <= notice.popupEndDate;
}

function dismissKey(notice: NoticeItem) {
  return `MGSS-dismissed-notice-${notice.id}-${notice.popupStartDate}-${notice.popupEndDate}-sheet-v4`;
}

export default function NoticePopup() {
  const [open, setOpen] = useState(false);
  const [managedNotices, setManagedNotices] = useState<NoticeItem[]>([]);

  useEffect(() => subscribeNotices(setManagedNotices), []);

  const managedPopupNotice = managedNotices.find((notice) => isPopupActive(notice)) ?? null;
  const fallbackPopupNotice = activeNotices.find((notice) => isPopupActive(notice)) ?? null;
  const popupNotice = managedPopupNotice ?? fallbackPopupNotice;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!popupNotice) {
      setOpen(false);
      return;
    }
    setOpen(window.localStorage.getItem(dismissKey(popupNotice)) !== "true");
  }, [popupNotice?.id, popupNotice?.popupStartDate, popupNotice?.popupEndDate]);

  const close = () => {
    if (popupNotice) window.localStorage.setItem(dismissKey(popupNotice), "true");
    setOpen(false);
  };

  if (!open || !popupNotice) return null;

  const isCurrentNotice = popupNotice.id === currentNotice.id;
  const useImageNotice = Boolean(popupNotice.imageSrc);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center px-2 py-3 sm:px-6 sm:py-5" role="dialog" aria-modal="true" aria-label="Important school notice">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.68)]" onClick={close} />
      <section
        className={`relative max-h-[92dvh] w-full overflow-hidden rounded-[8px] bg-white shadow-2xl ${useImageNotice ? "max-w-[min(97vw,940px)]" : "max-w-[610px]"}`}
        style={{ boxShadow: "0 20px 70px -22px rgba(0,0,0,0.9)" }}
      >
        {useImageNotice ? (
          <div className="flex max-h-[92dvh] flex-col bg-[#f3f6f8] p-2 sm:p-4">
            <div className="z-10 mb-2 flex shrink-0 items-center justify-between gap-3 rounded-lg border bg-white/95 px-3 py-2 shadow-sm backdrop-blur" style={{ borderColor: "#d8e4ea" }}>
              <div className="min-w-0">
                <div className="truncate text-[13px] font-semibold" style={{ color: "var(--color-forest-deep)" }}>
                  {popupNotice.title}
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: "var(--color-brass-deep)" }}>
                  {popupNotice.date}
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close notice"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border bg-white shadow-sm transition hover:scale-105"
                style={{ borderColor: "#cfd5dc", color: "#5f6875" }}
              >
                <X size={18} strokeWidth={2.5} />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto" style={{ WebkitOverflowScrolling: "touch" }}>
              <div className="mx-auto w-full max-w-[720px] rounded-md bg-white p-1 shadow-lg sm:p-2">
                <img src={popupNotice.imageSrc} alt={popupNotice.title} className="mx-auto h-auto w-full select-none object-contain" />
              </div>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={close}
              aria-label="Close notice"
              className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border bg-white shadow-md transition hover:scale-105"
              style={{ borderColor: "#cfd5dc", color: "#8a8f98" }}
            >
              <X size={17} strokeWidth={2.5} />
            </button>
            <div className="max-h-[90dvh] overflow-auto bg-white px-4 py-4 sm:px-7 sm:py-6">
              <div className="mx-auto min-h-[760px] max-w-[560px] bg-white text-center">
            <div className="flex items-start justify-between gap-3 border-b-2 pb-2 text-left" style={{ borderColor: "#4cb9d5" }}>
              <img src="/assets-images/school-logo.jpg" alt="" className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-20 sm:w-20" />
              <div className="min-w-0 flex-1 text-center">
                <div className="text-[10px] italic leading-none sm:text-[12px]" style={{ color: "#34a6c7" }}>
                  "Marching towards perfection........"
                </div>
                <div className="mt-1 text-[26px] font-extrabold leading-[0.9] sm:text-[38px]" style={{ color: "#33aacf", textShadow: "1px 1px 0 rgba(255,209,25,0.55)" }}>
                  MORNING GLORY
                </div>
                <div className="text-[22px] font-extrabold leading-none sm:text-[34px]" style={{ color: "#27a4cd" }}>
                  SECONDARY SCHOOL
                </div>
                <div className="mt-1 text-[11px] font-semibold sm:text-[13px]" style={{ color: "#607080" }}>
                  Mahendranagar, Kanchanpur
                </div>
              </div>
              <div className="hidden shrink-0 text-right text-[11px] font-semibold leading-relaxed sm:block" style={{ color: "#667085" }}>
                Ph. No. 099-520666<br />
                099-524772<br />
                <span className="mt-2 block">PAN: 303388375</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between text-[12px] sm:text-[14px]" style={{ color: "#7b8490" }}>
              <span>Ref No. 153-2082/083</span>
              <span>Date: {popupNotice.date}</span>
            </div>

            <div className="mt-10 text-center">
              <img src="/assets-images/school-logo.jpg" alt="" className="mx-auto h-16 w-16 rounded-full object-cover opacity-85" />
              {isCurrentNotice ? (
                <>
                  <h3 className="mt-8 text-[28px] font-bold leading-tight sm:text-[36px]" style={{ color: "#404040" }}>
                    सूचना ! &nbsp; सूचना !! &nbsp; सूचना !!!
                  </h3>
                  <div className="mt-4 text-[12px] font-semibold sm:text-[14px]" style={{ color: "#505050" }}>
                    विषय: कक्षा ११ को परीक्षा आवेदन फाराम भर्ने सम्बन्धमा
                  </div>
                </>
              ) : (
                <>
                  <h3 className="mt-8 text-[28px] font-bold leading-tight sm:text-[34px]" style={{ color: "#404040" }}>
                    सूचना
                  </h3>
                  <div className="mx-auto mt-4 max-w-[430px] text-[13px] font-semibold sm:text-[15px]" style={{ color: "#505050" }}>
                    {popupNotice.title}
                  </div>
                </>
              )}
            </div>

            {isCurrentNotice ? (
              <div className="mx-auto mt-10 max-w-[430px] text-left text-[13px] leading-[1.85] sm:text-[15px]" style={{ color: "#4c4c4c" }}>
                <p>
                  उपरोक्त विषयका सम्बन्धमा कक्षा ११ को परीक्षा सञ्चालन गर्नका लागि २०८३ वैशाख ३१ गतेभित्र परीक्षा फाराम भरि सक्नुपर्ने सम्बन्धित सम्पूर्ण विद्यार्थीहरूलाई तपशील बमोजिमका कागजातसहित परीक्षा फाराम भरि बुझाउनु हुन जानकारी गराइन्छ।
                </p>
                <div className="mt-3 font-semibold underline">तपशील</div>
                <ul className="mt-2 list-disc space-y-1 pl-7">
                  <li>२०८३ वैशाख ३१ गतेभित्र फाराम भरेर बुझाई सक्नुपर्नेछ।</li>
                  <li>स्कुल ड्रेसको फोटो थान-२</li>
                  <li>कक्षा १० को ग्रेडसिटको प्रतिलिपि</li>
                  <li>परीक्षा शुल्क - रु. ६१० सैद्धान्तिक<br />रु. ७५ प्रति प्रयोगात्मक विषय</li>
                  <li>परीक्षा फाराम बुझाउँदा कक्षा ११ को बाँकी रहेको सम्पूर्ण शुल्क चुक्ता गर्नुपर्नेछ।</li>
                </ul>
              </div>
            ) : (
              <pre className="mx-auto mt-10 max-w-[430px] whitespace-pre-wrap text-left text-[13px] leading-[1.85] sm:text-[15px]" style={{ color: "#4c4c4c", fontFamily: "'Courier New', Consolas, monospace" }}>
                {popupNotice.fullContent || popupNotice.description}
              </pre>
            )}

            <div className="mt-12 flex justify-end pr-10 text-[13px]" style={{ color: "#555" }}>
              <div className="text-center">
                <div className="h-14 w-28 rotate-[-16deg] border-b-2 border-[#555]" />
                प्रधानाध्यापक
              </div>
            </div>

            <div className="mt-12 border-t-2 pt-2 text-center text-[11px] sm:text-[13px]" style={{ borderColor: "#4cb9d5", color: "#8abccc" }}>
              Website: www.morningglory.edu.np<br />
              Email: morningglorysecondary@outlook.com / glorymng30@gmail.com
            </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
