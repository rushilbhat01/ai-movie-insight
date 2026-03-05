import { isValidImdbId } from "@/lib/validation";

describe("isValidImdbId", () => {
  it("returns true for valid IMDb IDs", () => {
    expect(isValidImdbId("tt0133093")).toBe(true);
    expect(isValidImdbId("tt3896198")).toBe(true);
    expect(isValidImdbId("tt12345678")).toBe(true);
    expect(isValidImdbId("tt0000001")).toBe(true);
  });

  it("returns false for empty string", () => {
    expect(isValidImdbId("")).toBe(false);
  });

  it("returns false for IDs without tt prefix", () => {
    expect(isValidImdbId("0133093")).toBe(false);
    expect(isValidImdbId("nm0000001")).toBe(false);
  });

  it("returns false for tt without numbers", () => {
    expect(isValidImdbId("tt")).toBe(false);
    expect(isValidImdbId("ttabcdef")).toBe(false);
  });

  it("returns false for mixed invalid formats", () => {
    expect(isValidImdbId("TT0133093")).toBe(false);
    expect(isValidImdbId("tt 0133093")).toBe(false);
    expect(isValidImdbId(" tt0133093")).toBe(false);
    expect(isValidImdbId("tt0133093 ")).toBe(false);
  });
});
