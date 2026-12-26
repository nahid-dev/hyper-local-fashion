"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { areas, categories } from "@/mock";
import { useSellerStore } from "@/store/sellerStore";
import type { CategoryId } from "@/types/catalog";

function useSellerHydrated() {
  return useSyncExternalStore(
    (onStoreChange) => useSellerStore.persist.onFinishHydration(onStoreChange),
    () => useSellerStore.persist.hasHydrated(),
    () => false
  );
}

export default function SellerOnboardingPage() {
  const router = useRouter();
  const isHydrated = useSellerHydrated();
  const { storeProfile, onboardingCompleted, completeOnboarding } =
    useSellerStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState(storeProfile.name);
  const [areaId, setAreaId] = useState(storeProfile.areaId);
  const [address, setAddress] = useState(storeProfile.address);
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    storeProfile.categories
  );
  const [deliveryFee, setDeliveryFee] = useState(
    String(storeProfile.deliveryFee)
  );
  const [estimatedDelivery, setEstimatedDelivery] = useState(
    storeProfile.estimatedDelivery
  );
  const [description, setDescription] = useState(storeProfile.description);
  const [error, setError] = useState<string | null>(null);

  if (!isHydrated) {
    return (
      <div className="h-96 bg-surface border border-border rounded animate-pulse" />
    );
  }

  const toggleCategory = (catId: CategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const handleNext = () => {
    setError(null);
    if (step === 1) {
      if (name.trim().length < 2 || address.trim().length < 5) {
        setError("Please enter a valid store name and street address.");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (selectedCategories.length === 0) {
        setError("Select at least one fashion category.");
        return;
      }
      const feeNum = Number(deliveryFee);
      if (Number.isNaN(feeNum) || feeNum < 0) {
        setError("Enter a valid delivery fee.");
        return;
      }
      setStep(3);
    }
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (description.trim().length < 10) {
      setError("Please enter a short store description (at least 10 characters).");
      return;
    }

    const area = areas.find((a) => a.id === areaId);
    completeOnboarding({
      name: name.trim(),
      areaId,
      areaName: area?.name ?? storeProfile.areaName,
      city: area?.city ?? storeProfile.city,
      address: address.trim(),
      categories: selectedCategories,
      deliveryFee: Number(deliveryFee) || 50,
      estimatedDelivery: estimatedDelivery.trim() || "30-45 mins",
      description: description.trim(),
      isOpen: true,
    });
    router.push("/seller/dashboard");
  };

  return (
    <div className="bg-surface border border-border rounded p-5 sm:p-8 space-y-6">
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2.5 rounded">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
              Seller Onboarding
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              {onboardingCompleted
                ? "Your boutique is live — you can update your onboarding details below."
                : "Set up your local boutique in 3 simple steps."}
            </p>
          </div>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded bg-background border border-border text-text-primary shrink-0">
          Step {step} of 3
        </span>
      </div>

      {/* Stepper indicator */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { num: 1, label: "Store Basics" },
          { num: 2, label: "Categories & Delivery" },
          { num: 3, label: "Bio & Launch" },
        ].map((item) => (
          <div
            key={item.num}
            className={`px-3 py-2 rounded border text-xs font-semibold flex items-center gap-2 ${
              step >= item.num
                ? "border-primary/50 bg-primary/5 text-primary"
                : "border-border bg-background text-text-secondary"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{item.label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleFinish} className="space-y-4">
        {step === 1 ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                Boutique / Store Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                Primary Neighborhood / Area
              </label>
              <select
                value={areaId}
                onChange={(e) => setAreaId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.city})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                Store Pickup Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-2">
                Fashion Categories You Sell
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {categories.map((cat) => {
                  const checked = selectedCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`p-3 rounded border text-left text-sm font-semibold transition-all cursor-pointer ${
                        checked
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-surface text-text-primary hover:border-primary/50"
                      }`}
                    >
                      {cat.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Local Delivery Fee (৳)
                </label>
                <input
                  type="number"
                  min={0}
                  value={deliveryFee}
                  onChange={(e) => setDeliveryFee(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                  Estimated Delivery Time
                </label>
                <input
                  type="text"
                  value={estimatedDelivery}
                  onChange={(e) => setEstimatedDelivery(e.target.value)}
                  placeholder="30-45 mins"
                  className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
                About Your Boutique
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>
          </div>
        ) : null}

        {error ? <p className="text-xs text-destructive">{error}</p> : null}

        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button type="button" onClick={handleNext} className="gap-1.5">
              Next Step
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button type="submit" className="gap-1.5">
              Complete Setup &amp; Open Dashboard
              <CheckCircle2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
