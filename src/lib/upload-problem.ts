import type { UploadKind } from "@medialane/sdk";
import { plainT } from "@medialane/ui/i18n";
import { uploadError } from "@medialane/ui/utils/upload-limits";

export function uploadProblem(file: File, kind: UploadKind): string | null {
  const problem = uploadError(file, kind);
  return problem ? plainT(problem.text, problem.vars) : null;
}
