import React, { useState } from "react";
import { ArrowSquareOut } from "phosphor-react";
import { books } from "../data";
import SectionTitle from "./SectionTitle";

// Spine looks repeat in this order, so any number of books makes a varied shelf.
// `height` is a share of the shelf height.
const SPINES = [
  { height: 1, width: 64, colors: "bg-accent text-ink" },
  { height: 0.88, width: 56, colors: "bg-ink text-white" },
  { height: 0.94, width: 68, colors: "bg-[#E9DFD3] text-ink" },
  { height: 0.97, width: 76, colors: "bg-[#592C03] text-white" },
];

function Reading() {
  const [selected, setSelected] = useState(0);

  if (books.length === 0) return null;

  const book = books[selected];

  return (
    <section
      id="reading"
      className="w-full px-4 sm:px-6 lg:px-10 mt-20 md:mt-[148px] scroll-mt-24"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <SectionTitle title={"Currently reading"} />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-8 lg:gap-16 items-end">
          <div className="[--shelf-h:230px] [--spine-scale:1] md:[--shelf-h:300px] md:[--spine-scale:1.3]">
            {/* Room above the books lets the picked one lift without being cut off. */}
            <div className="flex items-end gap-2 md:gap-2.5 px-3 pt-10 overflow-x-auto overscroll-x-contain">
              {books.map((item, index) => {
                const spine = SPINES[index % SPINES.length];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelected(index)}
                    aria-pressed={index === selected}
                    aria-label={item.title}
                    className={`book relative min-w-[44px] rounded-t-[5px] shadow-[inset_-7px_0_9px_-7px_rgba(0,0,0,0.4)] ${spine.colors}`}
                    style={{
                      flex: `0 1 calc(${spine.width}px * var(--spine-scale))`,
                      height: `calc(var(--shelf-h) * ${spine.height})`,
                      "--spine-length": `calc(var(--shelf-h) * ${spine.height} - 28px)`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="book-title text-left text-[13px] md:text-[16px] font-bold leading-[1.25]"
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
            <div aria-hidden="true" className="h-2.5 rounded-sm bg-ink" />
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl bg-white border border-ink/10 shadow-soft p-6 md:p-9 min-h-[190px] md:min-h-[230px]"
          >
            <div key={selected} className="swap-in flex flex-col items-start">
              <h3 className="text-[26px] md:text-[34px] font-bold text-ink leading-[1.12] tracking-[-0.02em] [overflow-wrap:anywhere]">
                {book.title}
              </h3>
              {book.source && (
                <p className="text-[17px] text-sandDark mt-3 [overflow-wrap:anywhere]">
                  {book.source}
                </p>
              )}
              {book.url && (
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-colors inline-flex items-center gap-2 min-h-[44px] mt-6 rounded-full border border-ink px-5 text-[15px] font-medium text-ink hover:bg-ink hover:text-white"
                >
                  Open it
                  <ArrowSquareOut size={16} weight="bold" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reading;
