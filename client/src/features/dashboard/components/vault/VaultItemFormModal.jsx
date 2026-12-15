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

const VaultItemFormModal = ({
  isOpen,
  onClose,
  initialItem = null,
  onSave,
}) => {
  const [selectedType, setSelectedType] = useState("login");
  const [formData, setFormData] = useState(initialFormData);

  const isEditMode = Boolean(initialItem);

  useEffect(() => {
    if (!isOpen) return;

    if (initialItem) {
      setSelectedType(initialItem.type);
      setFormData({
        ...initialFormData,
        loginName: initialItem.title || "",
        website: initialItem.subtitle || "",
        username: initialItem.username || "",
        password: initialItem.password || "",

        cardName: initialItem.title || "",
        cardholder: initialItem.cardholder || "",
        cardNumber:
          initialItem.cardNumber ||
          (initialItem.last4 ? `•••• •••• •••• ${initialItem.last4}` : ""),
        expiryDate:
          initialItem.expiryMonth && initialItem.expiryYear
            ? `${initialItem.expiryMonth}/${initialItem.expiryYear.slice(-2)}`
            : "",
        cvv: initialItem.cvv || "",

        noteTitle: initialItem.title || "",
        noteContent: initialItem.preview || "",

        identityName: initialItem.title || "",
        fullName: initialItem.fullName || "",
        identityEmail: initialItem.email || "",
        phone: initialItem.phone || "",
        dateOfBirth: initialItem.dateOfBirth || "",
        address: initialItem.address || "",
      });
    } else {
      setSelectedType("login");
      setFormData(initialFormData);
    }
  }, [isOpen, initialItem]);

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

  function handleSubmit() {
    const updatedFields = {
      type: selectedType,
      updatedAt: "Just now",
      ...(selectedType === "login" && {
        title: formData.loginName,
        subtitle: formData.website,
        username: formData.username,
        password: formData.password,
      }),
      ...(selectedType === "card" && {
        title: formData.cardName,
        cardholder: formData.cardholder,
        last4: formData.cardNumber.slice(-4),
        expiryMonth: formData.expiryDate.split("/")[0] || "",
        expiryYear: formData.expiryDate.split("/")[1]
          ? `20${formData.expiryDate.split("/")[1]}`
          : "",
      }),
      ...(selectedType === "note" && {
        title: formData.noteTitle,
        subtitle: "Secure note",
        preview: formData.noteContent,
      }),
      ...(selectedType === "identity" && {
        title: formData.identityName,
        subtitle: "Personal identity",
        fullName: formData.fullName,
        email: formData.identityEmail,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        address: formData.address,
      }),
    };

    onSave?.(updatedFields);
    onClose();
  }

  if (!isOpen) return null;

  const SelectedFields = fieldComponents[selectedType];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a11]/75 p-4">
      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-115 flex-col overflow-hidden rounded-[20px] border border-border-intense bg-bg-tertiary p-6 shadow-2xl">
        {/* Heading */}
        <h2 className="shrink-0 text-xl font-bold text-text">
          {isEditMode ? "Edit item" : "New item"}
        </h2>

        {/* Item type selector */}
        <div className="mt-5 grid shrink-0 grid-cols-4 gap-1 rounded-xl border border-border bg-bg p-1">
          {itemTypes.map((item) => {
            const Icon = item.icon;
            const isActive = selectedType === item.value;

            return (
              <button
                key={item.value}
                type="button"
                disabled={isEditMode}
                onClick={() => setSelectedType(item.value)}
                className={`flex items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border-border-intense bg-surface-raised text-text shadow-sm"
                    : "border-transparent text-text-dim hover:bg-surface hover:text-text"
                } ${isEditMode && !isActive ? "cursor-not-allowed opacity-50" : ""}`}>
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
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="md" onClick={handleSubmit}>
            {isEditMode ? "Save changes" : "Save item"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VaultItemFormModal;
