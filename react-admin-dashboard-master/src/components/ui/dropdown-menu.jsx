import { useEffect, useRef, useState } from "react";

const DropdownMenu = ({ trigger, items }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close on outside click
  useEffect(() => {
    const handle = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  // close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="p-2 rounded-md hover:bg-gray-700 focus:outline-none"
      >
        {trigger}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-md border border-gray-700 bg-gray-800 text-gray-200 shadow-lg z-50">
          <div className="py-1">
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => {
                  item.onClick?.();
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-700"
              >
                {item.icon && <item.icon size={14} />}
                <span className={item.danger ? "text-red-400" : ""}>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
