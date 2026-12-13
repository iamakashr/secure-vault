import { useState, useEffect } from "react";
import { Lock, CreditCard, FileText, ContactRound } from "lucide-react";

import Button from "../../../../components/ui/Button";

import LoginFields from "./fields/LoginFields";
import CardFields from "./fields/CardFields";
import SecureNoteFields from "./fields/SecureNoteFields";
import IdentityFields from "./fields/IdentityFields";

const itemTypes = [
  { label: "Login", value: "login", icon: Lock },
  { label: "Card", value: "card", icon: CreditCard },
  { label: "Note", value: "note", icon: FileText },
  { label: "Identity", value: "identity", icon: ContactRound },
];

const initialFormData = {
  loginName: "",
  website: "",
  username: "",
  password: "",

  cardName: "",
  cardholder: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",

  noteTitle: "",
  noteContent: "",

  identityName: "",
  fullName: "",
  identityEmail: "",
  phone: "",
  dateOfBirth: "",
  address: "",
};

const fieldComponents = {
  login: LoginFields,
  card: CardFields,
  note: SecureNoteFields,
  identity: IdentityFields,
};

const VaultItemFormModal = ({ isOpen, onClose }) => {
  const [selectedType, setSelectedType] = useState("login");
  const [formData, setFormData] = useState(initialFormData);

  // Lock background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleClose() {
    onClose();
  }

  if (!isOpen) return null;

  const SelectedFields = fieldComponents[selectedType];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a11]/75 p-4">
      {/* Modal */}
      <div className="flex max-h-[90vh] w-full max-w-115 flex-col overflow-hidden rounded-[20px] border border-border-intense bg-bg-tertiary p-6 shadow-2xl">
        {/* Heading */}
        <h2 className="shrink-0 text-xl font-bold">New item</h2>

        {/* Item type selector */}
        <div className="mt-5 grid shrink-0 grid-cols-4 gap-1 rounded-xl border border-border bg-bg p-1">
          {itemTypes.map((item) => {
            const Icon = item.icon;
            const isActive = selectedType === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setSelectedType(item.value)}
                className={`flex items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border-border-intense bg-surface-raised text-text shadow-sm"
                    : "border-transparent text-text-dim hover:bg-surface hover:text-text"
                }`}>
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected fields */}
        <div className="mt-5 min-h-0 flex-1 overflow-y-auto pr-0.5">
          <SelectedFields formData={formData} onChange={handleFieldChange} />
        </div>

        {/* Footer */}
        <div className="mt-6 flex shrink-0 justify-end gap-3 border-t border-border pt-5">
          <Button variant="outline" size="md" onClick={handleClose}>
            Cancel
          </Button>

          <Button variant="primary" size="md">
            Save item
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VaultItemFormModal;
