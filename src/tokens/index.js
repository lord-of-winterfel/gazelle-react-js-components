export * from "./colors.js";
export * from "./spacing.js";
export * from "./typography.js";
export * from "./radius.js";

import { colors } from "./colors.js";
import { radius } from "./radius.js";
import { spacing } from "./spacing.js";
import { typography } from "./typography.js";

export const tokens = {
  colors,
  spacing,
  radius,
  typography
};

