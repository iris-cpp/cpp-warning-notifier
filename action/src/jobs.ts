// The jobs whose logs are scanned: every job of the run but the notifier's
// own. A skipped job never ran, so it has no log to download.
export function jobsToScan<Job extends { id: number; conclusion: string | null }>(
  jobs: Job[],
  ownJobId: number,
): Job[] {
  return jobs.filter((job) => job.id !== ownJobId && job.conclusion !== "skipped");
}
