import { useState, useEffect } from "react";
import {
  X,
  Lock,
  CreditCard,
  FileText,
  ContactRound,
  Star,
  Copy,
  Check,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
} from "lucide-react";

import Avatar from "../../../../components/ui/Avatar";
import StatusBadge from "../../../../components/ui/StatusBadge";
import Button from "../../../../components/ui/Button";
import useVaultItemDetails from "../../hooks/useVaultItemDetails";

const typeIcons = {
  login: Lock,
  card: CreditCard,
  note: FileText,
  identity: ContactRound,
};

const DetailField = ({ label, value, isSecret = false, multiline = false }) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedValue =
    typeof value === "string" ? value.replace(/\\n/g, "\n") : value;
  const displayValue = formattedValue || "—";

  const handleCopy = async () => {
    if (!formattedValue) return;
    await navigator.clipboard.writeText(formattedValue);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border bg-bg p-3.5">
      <p className="text-xs font-medium text-text-dim">{label}</p>
      <div
        className={`mt-1 flex justify-between gap-2 ${
          multiline ? "items-start" : "items-center"
        }`}>
        <p
          className={`font-mono text-sm text-text ${
            multiline ? "whitespace-pre-wrap break-words" : "truncate"
          }`}>
          {isSecret && !revealed ? "••••••••••••" : displayValue}
        </p>

        <div className="flex shrink-0 items-center gap-1">
          {isSecret && (
            <button
              type="button"
              onClick={() => setRevealed((prev) => !prev)}
              className="rounded-lg p-1.5 text-text-dim hover:bg-bg-secondary hover:text-text">
              {revealed ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg p-1.5 text-text-dim hover:bg-bg-secondary hover:text-text">
            {copied ? (
              <Check size={15} className="text-success" />
            ) : (
              <Copy size={15} />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const VaultItemDetailsDrawer = ({
  item,
  onClose,
  onEdit,
  onToggleFavorite,
  onDelete,
}) => {
  const { fetchItemDetails, itemDetails, isLoading, error } =
    useVaultItemDetails();

  const itemId = item?._id || item?.id;

  // Fetch full decrypted details whenever an item is opened
  useEffect(() => {
    if (!itemId) return;
    fetchItemDetails(itemId);
  }, [itemId]);

  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [item]);

  if (!item) return null;

  // Merge grid summary item with full decrypted details from GET /api/vault/:id
  const activeItem =
    itemDetails && (itemDetails._id || itemDetails.id) === itemId
      ? { ...item, ...itemDetails }
      : item;

  const TypeIcon = typeIcons[activeItem.type] || Lock;

  const formattedExpiry =
    activeItem.expiry ||
    (activeItem.expiryMonth && activeItem.expiryYear
      ? `${activeItem.expiryMonth}/${String(activeItem.expiryYear).slice(-2)}`
      : "");

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-[#060a11]/75 backdrop-blur-[2px]">
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-border-intense bg-bg-tertiary p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div className="flex min-w-0 items-center gap-3">
            {activeItem.type === "login" ? (
              <Avatar name={activeItem.title} size="md" />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-accent">
                <TypeIcon size={20} />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-xl font-bold text-text">
                  {activeItem.title}
                </h2>
                <button
                  type="button"
                  onClick={() => onToggleFavorite?.(activeItem)}
                  className="shrink-0 text-text-dim hover:text-warning">
                  <Star
                    size={16}
                    className={
                      activeItem.favorite ? "fill-warning text-warning" : ""
                    }
                  />
                </button>
              </div>
              <p className="truncate text-xs text-text-dim">
                {activeItem.subtitle || activeItem.url || activeItem.website}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-text-dim hover:bg-bg-secondary hover:text-text">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div
          key={itemId}
          className="mt-5 flex-1 space-y-3 overflow-y-auto pr-0.5">
          <div className="flex items-center gap-2 pb-1">
            <StatusBadge icon={TypeIcon} size="sm" variant="default">
              {activeItem.type.charAt(0).toUpperCase() +
                activeItem.type.slice(1)}
            </StatusBadge>
            <span className="text-xs text-text-faint">
              Updated {activeItem.updatedAt}
            </span>
            {isLoading && (
              <span className="ml-auto text-xs text-accent animate-pulse">
                Loading...
              </span>
            )}
          </div>

          {error && (
            <p className="rounded-lg bg-danger-soft p-3 text-xs text-danger">
              {error}
            </p>
          )}

          {activeItem.type === "login" && (
            <>
              <DetailField
                label="Website"
                value={
                  activeItem.url || activeItem.website || activeItem.subtitle
                }
              />
              <DetailField
                label="Username / Email"
                value={activeItem.username || activeItem.email}
              />
              <DetailField
                label="Password"
                value={activeItem.password}
                isSecret
              />
            </>
          )}

          {activeItem.type === "card" && (
            <>
              <DetailField
                label="Cardholder"
                value={activeItem.cardholder || activeItem.cardholderName}
              />
              <DetailField
                label="Card Number"
                value={activeItem.cardNumber}
                isSecret
              />
              <DetailField label="Expiry" value={formattedExpiry} />
              <DetailField label="CVV" value={activeItem.cvv} isSecret />
            </>
          )}

          {activeItem.type === "note" && (
            <DetailField
              label="Secure Note"
              value={
                activeItem.note || activeItem.content || activeItem.preview
              }
              multiline
            />
          )}

          {activeItem.type === "identity" && (
            <>
              <DetailField label="Full Name" value={activeItem.fullName} />
              <DetailField label="Email" value={activeItem.email} />
              <DetailField label="Phone" value={activeItem.phone} />
              <DetailField
                label="Date of Birth"
                value={activeItem.dateOfBirth || activeItem.dob}
              />
              <DetailField label="Address" value={activeItem.address} />
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete?.(activeItem);
            }}
            className="flex items-center gap-2 rounded-lg border border-danger/40 bg-danger-soft px-4 py-2 text-sm font-medium text-danger hover:bg-danger/20">
            <Trash2 size={15} />
            Delete
          </button>

          <Button
            variant="primary"
            size="md"
            onClick={() => {
              onClose();
              onEdit?.(activeItem);
            }}>
            <Pencil size={15} />
            Edit item
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VaultItemDetailsDrawer;
