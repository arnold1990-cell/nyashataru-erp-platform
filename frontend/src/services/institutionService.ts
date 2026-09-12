import { verificationService } from "./verificationService";
import type { InstitutionLookup } from "../types/institution";

export const institutionService = {
  verify: (payload: InstitutionLookup) => verificationService.verifyInstitution({ ...payload }),
};
