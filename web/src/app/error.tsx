"use client";
import { ErrorBox } from "@/components/nav";
export default function Oops({ reset }: { error: Error; reset: () => void }) {
  return <ErrorBox retry={reset} />;
}
