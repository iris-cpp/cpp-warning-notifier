import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { jobsToScan } from "./jobs.ts";

describe("jobsToScan", () => {
  it("leaves out the notifier's own job", () => {
    const jobs = [
      { id: 1, conclusion: "success" },
      { id: 2, conclusion: null },
    ];
    assert.deepEqual(jobsToScan(jobs, 2), [{ id: 1, conclusion: "success" }]);
  });

  it("leaves out skipped jobs, which have no log", () => {
    const jobs = [
      { id: 1, conclusion: "success" },
      { id: 2, conclusion: "skipped" },
      { id: 3, conclusion: "failure" },
    ];
    assert.deepEqual(
      jobsToScan(jobs, 4).map((job) => job.id),
      [1, 3],
    );
  });
});
