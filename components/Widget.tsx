"use client";
import { useEffect, useState } from "react";

import { clientEnv } from "@/lib/env";

const WIDGETS_URL = clientEnv.NEXT_PUBLIC_WIDGETS_URL;
const WIDGET_ID = clientEnv.NEXT_PUBLIC_WIDGET_ID;

export default function Widget() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `${WIDGETS_URL}/widget.js`;
    script.async = true;
    script.onload = () => setLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!loaded) return null;
  return (
    // @ts-expect-error Custom element type
    <hyper-sales-widget widget-id={WIDGET_ID} />
  );
}
