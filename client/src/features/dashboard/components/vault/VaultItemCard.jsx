import {
  Lock,
  CreditCard,
  FileText,
  ContactRound,
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  Star,
  Copy,
} from "lucide-react";

import Avatar from "../../../../components/ui/Avatar";
import StatusBadge from "../../../../components/ui/StatusBadge";
import Button from "../../../../components/ui/Button";
import VaultItemMenu from "./VaultItemMenu";

const itemTypeConfig = {
  login: {
    label: "Login",
    icon: Lock,
    getSubtitle: (item) => item.username,
  },
  card: {
    label: "Card",
    icon: CreditCard,
    getSubtitle: (item) => `•••• •••• •••• ${item.last4}`,
  },
  note: {
    label: "Note",
    icon: FileText,
    getSubtitle: (item) => item.subtitle,
  },
  identity: {
    label: "Identity",
    icon: ContactRound,
    getSubtitle: (item) => item.fullName,
  },
};

const strengthConfig = {
  weak: { label: "Weak", variant: "danger", icon: ShieldAlert },
  medium: { label: "Medium", variant: "warning", icon: AlertTriangle },
  strong: { label: "Strong", variant: "success", icon: ShieldCheck },
};

const VaultItemCard = ({
  item,
  openMenuId,
  setOpenMenuId,
  onEdit,
  onToggleFavorite,
  onDelete,
}) => {
  const typeConfig = itemTypeConfig[item.type];
  const TypeIcon = typeConfig.icon;
  const strength = strengthConfig[item.strength];

  return (
    <div className="col-span-3 flex flex-col gap-2.5 rounded-xl border border-border bg-bg-tertiary p-4 hover:border-accent transition-colors">
      <div className="flex items-center gap-3">
        <div className="shrink-0">
          {item.type === "login" ? (
            <Avatar name={item.title} size="md" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bg-secondary text-accent">
              <TypeIcon size={20} />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="truncate text-lg font-bold text-text">
              {item.title}
            </h2>
            {item.favorite && (
              <Star className="h-4 w-4 shrink-0 fill-warning text-warning" />
            )}
          </div>
          <p className="truncate font-mono text-xs font-medium text-text-dim">
            {typeConfig.getSubtitle(item)}
          </p>
        </div>
        <VaultItemMenu
          item={item}
          openMenuId={openMenuId}
          setOpenMenuId={setOpenMenuId}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
          onDelete={onDelete}
        />
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge icon={TypeIcon} size="sm" variant="default">
          {typeConfig.label}
        </StatusBadge>

        {strength && (
          <StatusBadge
            icon={strength.icon}
            size="sm"
            variant={strength.variant}>
            {strength.label}
          </StatusBadge>
        )}
      </div>
      <div className="my-1 border-t border-border" />
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-light text-text-faint">
          Updated {item.updatedAt}
        </p>

        <Button variant="outline" size="sm">
          <Copy size={13} />
          Copy
        </Button>
      </div>
    </div>
  );
};

export default VaultItemCard;
