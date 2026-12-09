import type { Study } from "./types";
import { reusableFrameworkStudy } from "./framework";
export type { Study, StudySection } from "./types";
import { enterpriseApiStudy, cloudNativeStudy } from "./enterprise";
import { workforceStudy } from "./workforce";
export const studies: Record<string, Study> = {
  "enterprise-workforce-synchronization": workforceStudy,
  "enterprise-api-platform": enterpriseApiStudy,
  "cloud-native-platform": cloudNativeStudy,
  "reusable-web-framework": reusableFrameworkStudy,
};
