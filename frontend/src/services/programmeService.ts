import { verificationService } from "./verificationService";
import type { ProgrammeLookup } from "../types/programme";

export const programmeService = {
  verify: (payload: ProgrammeLookup) => verificationService.verifyProgramme({ ...payload }),
};
