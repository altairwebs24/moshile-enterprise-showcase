import { describe, expect, it } from "vitest";

import { materials } from "@/data/moshile";

describe("Moshile flyer material rates", () => {
  it("lists building sand at R 650.00 per 1.5 ton", () => {
    expect(materials[0].price).toBe("R 650.00");
    expect(materials[0].quantity).toBe("per 1.5 ton");
  });

  it("lists plaster and river sand at R 850.00 per 1.5 ton", () => {
    expect(materials[1].price).toBe("R 850.00");
    expect(materials[1].quantity).toBe("per 1.5 ton");
  });

  it("lists B-Mix concrete at R 800.00 per 1.5 ton", () => {
    expect(materials[2].price).toBe("R 800.00");
    expect(materials[2].quantity).toBe("per 1.5 ton");
  });
});