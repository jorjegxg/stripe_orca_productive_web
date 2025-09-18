"use client";

import { PlainButton } from "./PlaingButton";

export function FreeButton() {
  return PlainButton("Founder I", () => {
    console.log("Free acount");
  });
}
