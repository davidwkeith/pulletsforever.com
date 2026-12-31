import { describe, expect, it } from "vitest";
import {
  standardSiteDocumentRkey,
  standardSiteDocumentURI,
  standardSitePublicationRkey,
  standardSitePublicationURI,
} from "../../scripts/standard-site.ts";

// `scripts/standard-site.ts` is Anglesite's file, unchanged. The Anglesite app
// makes the same keys when it writes the records, so these values are fixed: a
// key that changes gives each published post a second record.
const SITE = "11111111-2222-3333-4444-555555555555";
const DID = "did:plc:owner";
const DATE = new Date("2026-01-01T00:00:00Z");

describe("Standard.site record keys", () => {
  it("has the same keys as the Anglesite app", () => {
    expect(standardSitePublicationRkey(SITE)).toBe("2xewzdeb5bjyt");
    expect(standardSiteDocumentRkey(SITE, "/notes/hello/", DATE)).toBe(
      "3mbd3542kroes",
    );
  });

  it("puts the keys into the at-URIs", () => {
    expect(standardSitePublicationURI(DID, SITE)).toBe(
      `at://${DID}/site.standard.publication/2xewzdeb5bjyt`,
    );
    expect(standardSiteDocumentURI(DID, SITE, "/notes/hello/", DATE)).toBe(
      `at://${DID}/site.standard.document/3mbd3542kroes`,
    );
  });
});
