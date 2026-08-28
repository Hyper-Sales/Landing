"use client";
// Icons
import { LoaderCircle } from "lucide-react";

export function LoadingPlaceholder({ text = "" }: { text?: string }) {
  return (
    <>
      <span className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-transparent transition-opacity duration-100 hover:opacity-50">
        <LoaderCircle className="h-[calc(100%/1.414*0.8)] w-[calc(100%/1.414*0.8)] animate-spin" />
      </span>
      {text && <span>{text}</span>}
    </>
  );
}
