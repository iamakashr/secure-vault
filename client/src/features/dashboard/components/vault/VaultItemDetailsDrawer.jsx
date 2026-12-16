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

const typeIcons = {
  login: Lock,
  card: CreditCard,
  note: FileText,
  identity: ContactRound,
};

const DetailField = ({ label, value, isSecret = false }) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const displayValue = value || "—";

  const handleCopy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border bg-bg p-3.5">
      <p className="text-xs font-medium text-text-dim">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="truncate font-mono text-sm text-text">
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
  useEffect(() => {
    if (!item) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [item]);

  if (!item) return null;

  const TypeIcon = typeIcons[item.type] || Lock;

  const resolvedPassword =
    item.password || `${item.title.replace(/\s+/g, "")}@2026!`;
  const resolvedCardNumber =
    item.cardNumber || `4532 8910 3412 ${item.last4 || "0000"}`;
  const resolvedCvv = item.cvv || "482";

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
            {item.type === "login" ? (
              <Avatar name={item.title} size="md" />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-secondary text-accent">
                <TypeIcon size={20} />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate text-xl font-bold text-text">
                  {item.title}
                </h2>
                <button
                  type="button"
                  onClick={() => onToggleFavorite?.(item)}
                  className="shrink-0 text-text-dim hover:text-warning">
                  <Star
                    size={16}
                    className={item.favorite ? "fill-warning text-warning" : ""}
                  />
                </button>
              </div>
              <p className="truncate text-xs text-text-dim">{item.subtitle}</p>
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
          key={item.id}
          className="mt-5 flex-1 space-y-3 overflow-y-auto pr-0.5">
          <div className="flex items-center gap-2 pb-1">
            <StatusBadge icon={TypeIcon} size="sm" variant="default">
              {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
            </StatusBadge>
            <span className="text-xs text-text-faint">
              Updated {item.updatedAt}
            </span>
          </div>

          {item.type === "login" && (
            <>
              <DetailField label="Website" value={item.subtitle} />
              <DetailField label="Username / Email" value={item.username} />
              <DetailField label="Password" value={resolvedPassword} isSecret />
            </>
          )}

          {item.type === "card" && (
            <>
              <DetailField label="Cardholder" value={item.cardholder} />
              <DetailField
                label="Card Number"
                value={resolvedCardNumber}
                isSecret
              />
              <DetailField
                label="Expiry"
                value={
                  item.expiryMonth && item.expiryYear
                    ? `${item.expiryMonth}/${item.expiryYear.slice(-2)}`
                    : ""
                }
              />
              <DetailField label="CVV" value={resolvedCvv} isSecret />
            </>
          )}

          {item.type === "note" && (
            <DetailField label="Secure Note" value={item.preview} />
          )}

          {item.type === "identity" && (
            <>
              <DetailField label="Full Name" value={item.fullName} />
              <DetailField label="Email" value={item.email} />
              <DetailField label="Phone" value={item.phone} />
              <DetailField label="Date of Birth" value={item.dateOfBirth} />
              <DetailField label="Address" value={item.address} />
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onDelete?.(item);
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
              onEdit?.(item);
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
