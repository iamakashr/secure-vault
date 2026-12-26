import { useState, useEffect } from "react";
import { Lock, CreditCard, FileText, ContactRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { vaultItemSchema } from "../../schemas/vaultItem.schema";
import useCreateVaultItem from "../../hooks/useCreateVaultItem";
import useUpdateVaultItem from "../../hooks/useUpdateVaultItem";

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
  onSaveSuccess,
}) => {
  const [selectedType, setSelectedType] = useState("login");

  const { createItem, error: createError } = useCreateVaultItem();
  const { updateVaultItem, error: updateError } = useUpdateVaultItem();
  const apiError = createError || updateError;

  const isEditMode = Boolean(initialItem);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(vaultItemSchema),
    defaultValues: {
      type: "login",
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
    },
  });

  // Populate form when editing or reset when creating
  useEffect(() => {
    if (!isOpen) return;

    if (initialItem) {
      setSelectedType(initialItem.type);

      reset({
        type: initialItem.type,

        loginName: initialItem.title || "",
        website: initialItem.website || "",
        username: initialItem.username || "",
        password: initialItem.password || "",

        cardName: initialItem.title || "",
        cardholder: initialItem.cardholder || "",
        cardNumber: initialItem.cardNumber || "",
        expiryDate:
          initialItem.expiryMonth && initialItem.expiryYear
            ? `${initialItem.expiryMonth}/${initialItem.expiryYear.slice(-2)}`
            : "",
        cvv: initialItem.cvv || "",

        noteTitle: initialItem.title || "",
        noteContent: initialItem.content || "",

        identityName: initialItem.title || "",
        fullName: initialItem.fullName || "",
        identityEmail: initialItem.email || "",
        phone: initialItem.phone || "",
        dateOfBirth: initialItem.dateOfBirth || "",
        address: initialItem.address || "",
      });
    } else {
      setSelectedType("login");
      reset();
    }
  }, [isOpen, initialItem, reset]);

  // Lock background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Convert frontend form data into backend payload
  const getPayload = (data) => {
    switch (data.type) {
      case "login":
        return {
          type: "login",
          title: data.loginName,
          website: data.website,
          username: data.username,
          password: data.password,
        };

      case "card": {
        const [expiryMonth, expiryYear] = data.expiryDate.split("/");

        return {
          type: "card",
          title: data.cardName,
          cardholder: data.cardholder,
          cardNumber: data.cardNumber,
          expiryMonth,
          expiryYear: `20${expiryYear}`,
          cvv: data.cvv,
        };
      }

      case "note":
        return {
          type: "note",
          title: data.noteTitle,
          content: data.noteContent,
        };

      case "identity":
        return {
          type: "identity",
          title: data.identityName,
          fullName: data.fullName,
          email: data.identityEmail,
          phone: data.phone,
          dateOfBirth: data.dateOfBirth,
          address: data.address,
        };

      default:
        throw new Error("Invalid vault item type");
    }
  };

  // Handle form submission

    const onSubmit = async (data) => {
      try {
        const payload = getPayload(data);

        if (isEditMode) {
          if (!isDirty) {
            onClose();
            return;
          }
          const { type, ...updatePayload } = payload;
          const updated = await updateVaultItem(initialItem._id, updatePayload);
          if (!updated) return;
          onSave?.(updated);
        } else {
          await createItem(payload);
        }

        reset();
        onClose();
        onSaveSuccess?.();
      } catch (error) {
        console.error("Vault item save failed:", error);
      }
    };


  if (!isOpen) return null;

  const SelectedFields = fieldComponents[selectedType];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a11]/75 p-4 backdrop-blur-[2px]">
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
                disabled={isEditMode || isSubmitting}
                onClick={() => {
                  setSelectedType(item.value);
                  setValue("type", item.value, {
                    shouldValidate: true,
                  });
                }}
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
          <SelectedFields
            register={register}
            setValue={setValue}
            watch={watch}
            errors={errors}
          />
        </div>

        {/* API error */}
        {apiError && <p className="mt-3 text-sm text-red-500">{apiError}</p>}

        {/* Footer */}
        <div className="mt-6 flex shrink-0 justify-end gap-3 border-t border-border pt-5">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
            disabled={isSubmitting}>
            Cancel
          </Button>

          <Button
            variant="primary"
            size="md"
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting || (isEditMode && !isDirty)}>
            {isSubmitting
              ? "Saving..."
              : isEditMode
                ? "Save changes"
                : "Save item"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VaultItemFormModal;
