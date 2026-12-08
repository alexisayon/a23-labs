import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  caseStudyHasDetailPage,
  publishedCaseStudies,
} from "../content/case-studies.ts";
import { homeExtras } from "../content/home-extras.ts";

describe("conditional marketing content", () => {
  it("hides empty team and pricing sections via empty arrays", () => {
    assert.equal(homeExtras.es.team.members.length, 0);
    assert.equal(homeExtras.en.pricing.packages.length, 0);
  });

  it("keeps placeholder rescue case unpublished", () => {
    const published = publishedCaseStudies().map((item) => item.slug);
    assert.equal(published.includes("ejemplo-rescate"), false);
  });

  it("marks published cases with summary as detail-ready", () => {
    const refut = publishedCaseStudies().find((item) => item.slug === "refut");
    assert.ok(refut);
    assert.equal(caseStudyHasDetailPage(refut), true);
  });
});
