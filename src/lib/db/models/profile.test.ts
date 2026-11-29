import { describe, it, expect } from "vitest";
import { ProfileModel } from "./profile";

describe("ProfileModel Mongoose validation", () => {
  it("allows saving a profile with empty startDate, empty bullet text, and empty optional fields", async () => {
    const doc = new ProfileModel({
      ownerId: "default",
      contact: {
        name: "Test Candidate",
        email: "candidate@example.com",
      },
      experience: [
        {
          id: "exp-1",
          company: "",
          role: "",
          startDate: "",
          endDate: "",
          bullets: [
            {
              id: "bullet-1",
              text: "",
            },
          ],
        },
      ],
      projects: [
        {
          id: "proj-1",
          name: "",
          bullets: [
            {
              id: "proj-bullet-1",
              text: "",
            },
          ],
        },
      ],
      education: [
        {
          id: "edu-1",
          institution: "",
          degree: "",
          startDate: "",
          endDate: "",
        },
      ],
    });

    await expect(doc.validate()).resolves.toBeUndefined();
  });
});
