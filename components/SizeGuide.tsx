
"use client";

import { useEffect, useState } from "react";
import { X, Ruler } from "lucide-react";

const sizeChart = [
  { size: "XS", length: 27, chest: 21.5 },
  { size: "S", length: 28, chest: 22.5 },
  { size: "M", length: 29, chest: 23.5 },
  { size: "L", length: 30, chest: 24.5 },
  { size: "XL", length: 31, chest: 25.5 },
  { size: "XXL", length: 32, chest: 26.5 },
];

export default function SizeGuide() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Size Guide Trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-brand transition-colors"
      >
        <Ruler size={16} />
        Size Guide
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-5 py-5 sm:px-8">
              <h2
                id="size-guide-title"
                className="text-2xl sm:text-3xl font-black uppercase tracking-tight"
              >
                SIZE GUIDE
              </h2>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close size guide"
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <X size={26} />
              </button>
            </div>

            {/* Chart */}
            <div className="px-5 py-10 sm:px-12 sm:py-14">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <h3 className="text-2xl sm:text-4xl font-normal uppercase tracking-tight">
                  Size Chart
                </h3>

                <span className="rounded-full border border-gray-300 px-5 py-2 text-xs sm:text-sm font-medium uppercase">
                  Size in inches
                </span>
              </div>

              <table className="w-full border-collapse text-center">
                <thead>
                  <tr className="border-b-2 border-black">
                    <th className="py-4 text-sm sm:text-lg font-bold uppercase">
                      Size
                    </th>
                    <th className="py-4 text-sm sm:text-lg font-bold uppercase">
                      Length
                    </th>
                    <th className="py-4 text-sm sm:text-lg font-bold uppercase">
                      Chest
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {sizeChart.map((item) => (
                    <tr
                      key={item.size}
                      className="border-b border-gray-300"
                    >
                      <td className="py-5 sm:py-6 font-bold">
                        {item.size}
                      </td>
                      <td className="py-5 sm:py-6">
                        {item.length}
                      </td>
                      <td className="py-5 sm:py-6">
                        {item.chest}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="mt-7 text-xs text-gray-500">
                All measurements are in inches. Please refer to
                the size chart before selecting your size.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
