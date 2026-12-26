"use client";

import { useEffect } from "react";
import { startSignatureMotion } from "@/lib/signature-motion";

export default function SignatureMotion() {
  useEffect(
    () =>
      startSignatureMotion({
        scene: "field",
        colors: ["#00e676", "#7ddc5a", "#f9bc13"],
        tilt: ".glass, [class*='card']",
      }),
    []
  );
  return null;
}
