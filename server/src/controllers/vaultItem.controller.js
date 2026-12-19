import { VaultItem } from "../models/vaultItem.model.js";
import { ApiError } from "../utils/api-error.js";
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

const getVaultItems = asyncHandler(async (req, res) => {
  const vaultItems = await VaultItem.find({ user: req.user._id }).sort({
    updatedAt: -1,
  });
  return res
    .status(200)
    .json(new ApiResponse(200, vaultItems, "Vault items fetched successfully"));
});

const getVaultItemById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const vaultItem = await VaultItem.findOne({
    _id: id,
    user: userId,
  });

  if (!vaultItem) {
    throw new ApiError(404, "Vault item not found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, vaultItem, "Vault item fetched successfully"));
});

const updateVaultItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const vaultItem = await VaultItem.findOne({
    _id: id,
    user: userId,
  });

  if (!vaultItem) {
    throw new ApiError(404, "Vault item not found");
  }

  const updatedItem = await VaultItem.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: req.body },
    { new: true, runValidators: true },
  );

  return res
    .status(200)
    .json(new ApiResponse(200, updatedItem, "Vault item updated successfully"));
});

const toggleFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const vaultItem = await VaultItem.findOne({
    _id: id,
    user: userId,
  });

  if (!vaultItem) {
    throw new ApiError(404, "Vault item not found");
  }

  vaultItem.favorite = !vaultItem.favorite;
  await vaultItem.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, vaultItem, "Favorite status updated successfully"),
    );
});

const deleteVaultItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user._id;

  const vaultItem = await VaultItem.findOne({
    _id: id,
    user: userId,
  });

  if (!vaultItem) {
    throw new ApiError(404, "Vault item not found");
  }

  await vaultItem.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Vault item deleted successfully"));
});

export {
  createVaultItem,
  getVaultItems,
  getVaultItemById,
  updateVaultItem,
  toggleFavorite,
  deleteVaultItem,
};
