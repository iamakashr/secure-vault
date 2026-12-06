import { vaultData } from "../data/vaultData.js";
import VaultItemCard from "../components/vault/VaultItemCard.jsx"
import VaultItemGrid from "../components/vault/VaultItemGrid.jsx";
import VaultEmptyState from "../components/vault/VaultEmptyState.jsx";
import VaultPagination from "../components/vault/VaultPagination.jsx";
import VaultToolbar from "../components/vault/VaultToolbar.jsx";


const Vault = () => {
  return (
    <>
      {/* <div className="grid grid-cols-12 gap-4">
        {vaultData.map((item) => (
          <VaultItemCard key={item.id} item={item} />
        ))}
      </div> */}
      {/* <div className="grid grid-cols-12 gap-4">
        {vaultData.map((item) => (
          <VaultItemGrid key={item.id} item={item} />
        ))}
      </div> */}
      
      {/* <VaultEmptyState/> */}

      {/* <VaultPagination/> */}

      <VaultToolbar/>
    </>
  );

}

export default Vault