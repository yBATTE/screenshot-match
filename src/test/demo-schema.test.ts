import { describe, expect, it } from "vitest";

import { demoRequestSchema } from "@/lib/demo-schema";

const validRequest = {
  name: "María Pérez",
  company: "Norte Automotores",
  email: "maria@norte.example",
  phone: "+54 9 11 5555-5555",
  industry: "concesionaria",
  message: "Quiero conocer el catálogo conectado.",
  website: "",
};

describe("demo request validation", () => {
  it("accepts a complete commercial request", () => {
    expect(demoRequestSchema.parse(validRequest)).toMatchObject({
      company: "Norte Automotores",
      industry: "concesionaria",
    });
  });

  it("rejects an invalid email", () => {
    expect(() => demoRequestSchema.parse({ ...validRequest, email: "no-es-un-email" })).toThrow();
  });

  it("rejects industries outside the four supported choices", () => {
    expect(() => demoRequestSchema.parse({ ...validRequest, industry: "banco" })).toThrow();
  });

  it("rejects letters in a phone number", () => {
    expect(() => demoRequestSchema.parse({ ...validRequest, phone: "llamame mañana" })).toThrow();
  });

  it("limits messages to 1000 characters", () => {
    expect(() => demoRequestSchema.parse({ ...validRequest, message: "a".repeat(1001) })).toThrow();
  });
});
