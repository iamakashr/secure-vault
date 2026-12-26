import { useEffect, useRef, useState } from "react";
import { MoreHorizontal, Pencil, Star, Trash2 } from "lucide-react";

const VaultItemMenu = ({
  item,
  onEdit,
  onToggleFavorite,
  onDelete,
  openMenuId,
  setOpenMenuId,
}) => {
  const menuRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const isOpen = openMenuId === item._id;

  const handleToggle = (e) => {
    e.stopPropagation();

    if (isOpen) {
      setOpenMenuId(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();

    const menuWidth = 245;
    const menuHeight = 170;

    const left = Math.max(
      8,
      Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8),
    );

    const top =
      window.innerHeight - rect.bottom >= menuHeight + 8
        ? rect.bottom + 8
        : Math.max(8, rect.top - menuHeight - 8);

    setPosition({ top, left });
    setOpenMenuId(item._id);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (e) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpenMenuId(null);
      }
    };

    const handleScroll = () => setOpenMenuId(null);

    document.addEventListener("pointerdown", handleOutsideClick);
    window.addEventListener("scroll", handleScroll, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [isOpen, setOpenMenuId]);

  return (
    <div ref={menuRef}>
      <button
        onClick={handleToggle}
        type="button"
        className="shrink-0 rounded-lg p-2 text-text-dim hover:bg-bg-secondary hover:text-text">
        <MoreHorizontal size={15} />
      </button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: position.top,
            left: position.left,
            width: 245,
            zIndex: 9999,
          }}
          className="rounded-xl border border-border bg-bg-tertiary p-2 shadow-xl">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(item);
              setOpenMenuId(null);
            }}
            className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm text-text hover:bg-bg-secondary">
            <Pencil size={16} className="shrink-0" />
            Edit
          </button>

          <button
            onClick={() => {
              onToggleFavorite?.(item);
              setOpenMenuId(null);
            }}
            className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm text-text hover:bg-bg-secondary">
            <Star size={16} className="shrink-0" />
            {item.favorite ? "Remove from favourites" : "Add to favourites"}
          </button>

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(item);
              setOpenMenuId(null);
            }}
            className="flex w-full items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm text-danger hover:bg-danger-soft">
            <Trash2 size={16} className="shrink-0" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default VaultItemMenu;
