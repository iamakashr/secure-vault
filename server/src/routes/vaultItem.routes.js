import { Router } from "express";
import * as vaultItemController from "../controllers/vaultItem.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";

import {
  createVaultItemSchema,
  updateVaultItemSchema,
  toggleFavoriteSchema,
} from "../validators/vaultItem.validator.js";

const vaultItemRouter = Router();

// PROTECTED ROUTES

vaultItemRouter.use(verifyJWT);

// CREATE VAULT ITEM
vaultItemRouter.post(
  "/",
  validate(createVaultItemSchema),
  vaultItemController.createVaultItem,
);
/* 
// GET ALL VAULT ITEMS
vaultItemRouter.get("/", vaultItemController.getVaultItems);

// GET SINGLE VAULT ITEM
vaultItemRouter.get("/:id", vaultItemController.getVaultItemById);

// UPDATE VAULT ITEM
vaultItemRouter.patch(
  "/:id",
  validate(updateVaultItemSchema),
  vaultItemController.updateVaultItem,
);

// TOGGLE FAVORITE
vaultItemRouter.patch(
  "/:id/favorite",
  validate(toggleFavoriteSchema),
  vaultItemController.toggleFavorite,
);

// DELETE VAULT ITEM
vaultItemRouter.delete("/:id", vaultItemController.deleteVaultItem);
 */
export default vaultItemRouter;
