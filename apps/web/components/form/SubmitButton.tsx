"use client";

import { Button } from "@workspace/ui/components/button";
import { useFormContext} from "react-hook-form";

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { formState: { isValid, isLoading, isSubmitting}} = useFormContext();
  return (
    <Button disabled={isLoading || !isValid || isSubmitting} type="submit" className="w-full">
      {isLoading || isSubmitting ? "Loading..." : children}
    </Button>
  );
}

