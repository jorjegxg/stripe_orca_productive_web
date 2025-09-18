"use client";

import { useState } from "react";
import api from "../api/axios";
import { PlainButton } from "./PlaingButton";

export function PaidButton() {
  const [loading, setLoading] = useState(false);

  const stripePayment = async () => {
    setLoading(true);

    const response = await api.post("/stripe/create-checkout-session");

    window.location.href = response.data.url;
  };

  return PlainButton(
    "Founder III Paid",
    () => {
      console.log("Paid acount");
      stripePayment();
    },
    loading
  );
}
