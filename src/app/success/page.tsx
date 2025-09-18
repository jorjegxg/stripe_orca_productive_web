"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Item } from "../classes/item";

const Success = () => {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<Item>();

  //query
  let params = useSearchParams();
  const session_id = params.get("session_id");

  useEffect(() => {
    var temp = api
      .get<Item>(`stripe/checkout-session?sessionId=${session_id}`)
      .then((res) => setItems(res.data))
      .then((res) => console.log(res));
  });

  return (
    <div className="flex items-center justify-center h-screen w-screen">
      <div>Thank you for being a part of our founders comunity</div>
      <br />
      <pre>{JSON.stringify(items, null, 2)}</pre>
    </div>
  );
};

export default Success;
