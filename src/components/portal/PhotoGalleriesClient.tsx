"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PHOTO_GALLERY_LIST } from "@/data/portal-data";

export function PhotoGalleriesClient() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [orderBy, setOrderBy] = useState("-1");
  const [pageSize, setPageSize] = useState("10");

  const filteredItems = useMemo(() => {
    let list = [...PHOTO_GALLERY_LIST];
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((item) => item.title.toLowerCase().includes(q));
    }
    if (orderBy === "title_bn") {
      list.sort((a, b) => a.title.localeCompare(b.title, "bn"));
    }
    return list.slice(0, Number(pageSize));
  }, [searchQuery, orderBy, pageSize]);

  const total = filteredItems.length;
  const toBnDigits = (num: number) =>
    String(num).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  return (
    <div className="bg-white rounded-[16px] p-4 md:p-6 flex flex-col gap-6 shadow-[0_2px_6px_rgba(0,0,0,0.05)]">
      {/* Title Bar */}
      <div className="title-bar">
        <h2 className="m-0 text-[24px] md:text-[28px] font-bold text-[#000000] leading-[1.2]">
          ফটোগ্যালারি
        </h2>
      </div>

      {/* Controls Bar: Search + Sort + Page Size */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <form onSubmit={handleSearch} className="flex items-center gap-1.5">
          <input
            type="text"
            name="search"
            id="search"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              if (e.target.value === "") setSearchQuery("");
            }}
            placeholder="অনুসন্ধান"
            className="h-[34px] w-[220px] sm:w-[260px] px-2.5 text-[14px] text-[#000] bg-white border border-[#909090] rounded-[2px] outline-none focus:border-[#00A63E]"
          />
          <button
            type="submit"
            id="search-btn"
            aria-label="অনুসন্ধান"
            className="h-[34px] w-[34px] bg-[#00A63E] hover:bg-[#008532] text-white rounded-[2px] border-0 inline-flex items-center justify-center cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-4 text-[14px] text-[#000]">
          <div className="flex items-center gap-2">
            <label htmlFor="orderBySelect">ক্রম অনুসারে</label>
            <select
              name="orderBy"
              id="orderBySelect"
              value={orderBy}
              onChange={(e) => setOrderBy(e.target.value)}
              className="h-[34px] px-2 border border-[#909090] rounded-[2px] bg-white text-[#000] text-[14px]"
            >
              <option value="-1">ডিফল্ট</option>
              <option value="title_bn">শিরোনাম</option>
              <option value="photo_gallery_type">ফটো গ্যালারির ধরণ</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="pageSizeSelect">পৃষ্ঠা আইটেম</label>
            <select
              name="pageSize"
              id="pageSizeSelect"
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              className="h-[34px] px-2 border border-[#909090] rounded-[2px] bg-white text-[#000] text-[14px]"
            >
              <option value="10">১০</option>
              <option value="20">২০</option>
              <option value="50">৫০</option>
              <option value="100">১০০</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stacked 50/50 Horizontal Gallery Cards */}
      <div className="flex flex-col">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="my-2 bg-white border border-[#d0d0d0] rounded-[4px] overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="w-full h-[240px] sm:h-[300px] bg-[#f0f0f0] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="flex flex-col justify-start">
                <p className="m-0 p-4 text-[14px] font-normal leading-[1.2] text-[#000000]">
                  {item.title}
                </p>
                <div className="px-4 pb-4">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#008532] hover:underline text-[14px] no-underline"
                  >
                    দেখুন
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="py-10 text-center text-[#555] text-[14px] border border-[#d0d0d0] rounded-[4px]">
            কোনো ফটোগ্যালারি পাওয়া যায়নি।
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-2 pt-2">
        <ul className="flex items-center gap-[2px] list-none p-0 m-0">
          <li className="bg-[#00A63E] text-white rounded-[4px]">
            <a
              tabIndex={0}
              className="block px-3 py-1.5 text-[14px] leading-[21px] text-white no-underline cursor-pointer"
            >
              ১
            </a>
          </li>
        </ul>

        <div className="text-[13px] text-[#333]">
          <span>
            দেখছেন {total > 0 ? "১" : "০"} থেকে {toBnDigits(total)} পর্যন্ত, মোট{" "}
            {toBnDigits(total)} এন্ট্রি
          </span>
        </div>
      </div>
    </div>
  );
}
