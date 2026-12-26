import { ArrowLeft, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded bg-primary/10 border border-secondary/40 mb-6">
          <SearchX className="w-9 h-9 text-primary" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary mb-3">
          Product not found
        </h1>
        <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-8">
          We couldn&apos;t find the fashion item you&apos;re looking for. It may have been removed or moved to another boutique.
        </p>
        <Button href="/products" className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Button>
      </div>
    </main>
  );
}
