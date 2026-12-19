import { VaultItem } from "../models/vaultItem.model.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/async-handler.js";

const createVaultItem = asyncHandler(async (req, res) => {
  const itemData = req.body;
  const userId = req.user._id;
  const vaultItem = await VaultItem.create({
    ...itemData,
    user: userId,
  });
  return res
    .status(201)
    .json(new ApiResponse(201, vaultItem, "Vault item created successfully"));
});

export { createVaultItem };