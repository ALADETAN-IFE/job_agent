import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { mockAi } from "./mock";
import { createAiPipeline, GeminiAiPipeline } from "./index";
import { ProfileSchema } from "@/lib/profile/schema";

describe("AiPipeline parseCv (Mock Pipeline)", () => {
  it("rejects empty CV text", async () => {
    await expect(mockAi.parseCv("")).rejects.toThrow("CV text is empty or invalid");
    await expect(mockAi.parseCv("   ")).rejects.toThrow("CV text is empty or invalid");
  });

  it("parses valid CV text into a fully validated Profile with stable IDs", async () => {
    const profile = await mockAi.parseCv("Sample extracted CV text");

    // Must validate through ProfileSchema
    const validated = ProfileSchema.parse(profile);
    expect(validated.contact.name).toBe("Tunde Adebayo");
    expect(validated.skills.length).toBeGreaterThan(0);
    expect(validated.experience.length).toBeGreaterThan(0);

    // Every experience bullet must have an ID
    for (const exp of validated.experience) {
      expect(exp.id).toBeTruthy();
      for (const bullet of exp.bullets) {
        expect(bullet.id).toBeTruthy();
      }
    }

    // Every project must have an ID
    for (const proj of validated.projects) {
      expect(proj.id).toBeTruthy();
      for (const bullet of proj.bullets) {
        expect(bullet.id).toBeTruthy();
      }
    }
  });
});

describe("createAiPipeline", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("throws a clear error when GEMINI_API_KEY is missing outside tests and USE_AI_MOCKS is not true", () => {
    process.env = { ...originalEnv, NODE_ENV: "development" };
    delete process.env.GEMINI_API_KEY;
    delete process.env.USE_AI_MOCKS;

    expect(() => createAiPipeline()).toThrow(/GEMINI_API_KEY is missing/i);
  });

  it("returns mockAi when USE_AI_MOCKS is true", () => {
    process.env = { ...originalEnv, NODE_ENV: "development", USE_AI_MOCKS: "true" };
    delete process.env.GEMINI_API_KEY;

    expect(createAiPipeline()).toBe(mockAi);
  });

  it("returns GeminiAiPipeline when GEMINI_API_KEY is set and mocks are disabled", () => {
    process.env = {
      ...originalEnv,
      NODE_ENV: "development",
      GEMINI_API_KEY: "test-placeholder-key",
    };
    delete process.env.USE_AI_MOCKS;

    expect(createAiPipeline()).toBeInstanceOf(GeminiAiPipeline);
  });
});
