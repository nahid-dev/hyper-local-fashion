"use client";

import { useState, useSyncExternalStore } from "react";
import { CheckCircle2, Settings } from "lucide-react";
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

export default function SellerSettingsPage() {
  const isHydrated = useSellerHydrated();
  const { storeProfile, updateStoreProfile } = useSellerStore();

  const [name, setName] = useState(storeProfile.name);
  const [areaId, setAreaId] = useState(storeProfile.areaId);
  const [address, setAddress] = useState(storeProfile.address);
  const [description, setDescription] = useState(storeProfile.description);
  const [deliveryFee, setDeliveryFee] = useState(
    String(storeProfile.deliveryFee)
  );
  const [estimatedDelivery, setEstimatedDelivery] = useState(
    storeProfile.estimatedDelivery
  );
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(
    storeProfile.categories
  );
  const [isOpen, setIsOpen] = useState(storeProfile.isOpen);
  const [saved, setSaved] = useState(false);

  if (!isHydrated) {
    return (
      <div className="h-96 bg-surface border border-border rounded animate-pulse" />
    );
  }

  const toggleCategory = (catId: CategoryId) => {
    setSaved(false);
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedArea = areas.find((a) => a.id === areaId);

    updateStoreProfile({
      name: name.trim() || storeProfile.name,
      areaId,
      areaName: matchedArea?.name ?? storeProfile.areaName,
      city: matchedArea?.city ?? storeProfile.city,
      address: address.trim() || storeProfile.address,
      description: description.trim() || storeProfile.description,
      deliveryFee: Math.max(0, Number(deliveryFee) || 0),
      estimatedDelivery:
        estimatedDelivery.trim() || storeProfile.estimatedDelivery,
      categories:
        selectedCategories.length > 0
          ? selectedCategories
          : storeProfile.categories,
      isOpen,
    });
    setSaved(true);
  };

  return (
    <div className="bg-surface border border-border rounded p-5 sm:p-8 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-border">
        <div className="bg-primary/10 text-primary p-2.5 rounded">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-text-primary">
            Store Settings &amp; Profile
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary">
            Update your boutique details, delivery fee, and open status.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
              Store Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
              Store Area
            </label>
            <select
              value={areaId}
              onChange={(e) => {
                setAreaId(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
            >
              {areas.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
            Store Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              setSaved(false);
            }}
            className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
            Store Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setSaved(false);
            }}
            className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
              Delivery Fee (৳)
            </label>
            <input
              type="number"
              min={0}
              value={deliveryFee}
              onChange={(e) => {
                setDeliveryFee(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-1.5">
              Estimated Delivery Time
            </label>
            <input
              type="text"
              value={estimatedDelivery}
              onChange={(e) => {
                setEstimatedDelivery(e.target.value);
                setSaved(false);
              }}
              className="w-full px-3 py-2.5 text-sm rounded border border-border bg-surface text-text-primary outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-semibold text-text-primary mb-2">
            Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-text-secondary border-border hover:border-primary"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-2.5 pt-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isOpen}
            onChange={(e) => {
              setIsOpen(e.target.checked);
              setSaved(false);
            }}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-sm font-semibold text-text-primary">
            Store is open for incoming orders
          </span>
        </label>

        {saved ? (
          <p className="text-xs sm:text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-3.5 py-2.5 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            Store profile updated successfully.
          </p>
        ) : null}

        <div className="pt-2">
          <Button type="submit" className="h-11 px-6 font-semibold">
            Save Store Profile
          </Button>
        </div>
      </form>
    </div>
  );
}
