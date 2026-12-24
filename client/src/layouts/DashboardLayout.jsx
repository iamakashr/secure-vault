import { useState } from "react";
import { Outlet } from "react-router-dom";
import DashboardSidebar from "../features/dashboard/components/DashboardSidebar.jsx";
import DashboardNavbar from "../features/dashboard/components/DashboardNavbar.jsx";
import VaultItemFormModal from "../features/dashboard/components/vault/VaultItemFormModal.jsx";
import Toast from "../components/ui/Toast";

export default function DashboardLayout() {
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [vaultRefreshKey, setVaultRefreshKey] = useState(0);
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Fixed sidebar on desktop */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-bg lg:block">
        <DashboardSidebar />
      </aside>

      {/* Main dashboard area */}
      <div className="min-h-screen min-w-0 lg:ml-64">
        {/* Navbar component */}
        <DashboardNavbar onNewItem={() => setIsItemModalOpen(true)} />

        {/* Dashboard pages */}
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet context={{ vaultRefreshKey }} />
        </main>
      </div>
      <VaultItemFormModal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        onSaveSuccess={() => {
          setVaultRefreshKey((prev) => prev + 1);
          setToastMessage("Vault item created successfully.");
          setTimeout(() => {
            setToastMessage("");
          }, 3000);
        }}
      />
      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
}
