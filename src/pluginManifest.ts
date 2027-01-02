/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Judge Notebook Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-judge`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-judge',
  version: '0.1.0-alpha.6',
  moduleId: 'judge',
  kind: 'route-cluster',
  title: 'Judge Notebook Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/inputSanitization",
  "@domain/models",
  "@hooks/workspaceStore/storeFacades"
]),
  sourceFileCount: 16,
  sourceFiles: Object.freeze([
  "src/components/JudgeNotebookScreen.tsx",
  "src/components/judge/JudgeAssignmentModal.tsx",
  "src/components/judge/JudgeClubModal.tsx",
  "src/components/judge/JudgeClubsTab.tsx",
  "src/components/judge/JudgeContractsTab.tsx",
  "src/components/judge/JudgeExpenseModal.tsx",
  "src/components/judge/JudgeExpensesTab.tsx",
  "src/components/judge/JudgeHeader.tsx",
  "src/components/judge/JudgeModalNotesField.tsx",
  "src/components/judge/JudgePrintPreviews.tsx",
  "src/components/judge/JudgeShowsTab.tsx",
  "src/components/judge/judgeNotebookTypes.ts",
  "src/components/judge/judgeStatusTone.ts",
  "src/components/routes/judge.tsx",
  "src/domain/judgeNotebook.ts",
  "src/hooks/workspaceStore/collectionJudgeNotebookActions.ts"
]),
});
