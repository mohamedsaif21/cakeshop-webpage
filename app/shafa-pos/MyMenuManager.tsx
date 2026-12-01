"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { inr } from "@/lib/invoice/format";
import { createMenuItem, updateMenuItem, uploadMenuPhoto } from "@/lib/menu/client";
import type { MenuCategory, MenuItemRecord } from "@/lib/menu/types";
import s from "./PosApp.module.css";

type Props = {
  products: MenuItemRecord[];
  onProductsChange: (items: MenuItemRecord[]) => void;
  loading: boolean;
  error: string | null;
  onReload: () => void;
};

type DishDraft = {
  name: string;
  cat: MenuCategory;
  isBlondie: boolean;
  half: string;
  full: string;
  badge: string;
};

const EMPTY_DRAFT: DishDraft = {
  name: "",
  cat: "brownies",
  isBlondie: false,
  half: "",
  full: "",
  badge: "",
};

export default function MyMenuManager({
  products,
  onProductsChange,
  loading,
  error,
  onReload,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<DishDraft>(EMPTY_DRAFT);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [actionError, setActionError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (photoPreview.startsWith("blob:")) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const resetForm = () => {
    setDraft(EMPTY_DRAFT);
    setPhotoFile(null);
    setPhotoPreview("");
    setFormError("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const handlePhotoChange = (file: File | undefined) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFormError("Use a JPG, PNG, or WEBP photo.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setFormError("The photo is too large. Please use an image under 5 MB.");
      return;
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setFormError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = draft.name.trim();
    const half = Number(draft.half);
    const full = Number(draft.full);

    if (!name) {
      setFormError("Add a dish name first.");
      return;
    }
    if (!Number.isFinite(half) || half <= 0 || !Number.isFinite(full) || full <= 0) {
      setFormError("Enter valid half and full prices.");
      return;
    }

    setSaving(true);
    setFormError("");
    setActionError("");

    try {
      const photo = photoFile ? await uploadMenuPhoto(photoFile) : undefined;
      const created = await createMenuItem({
        name,
        cat: draft.cat,
        isBlondie: draft.cat === "brownies" && draft.isBlondie,
        half,
        full,
        badge: draft.badge.trim() || undefined,
        photo,
        active: true,
      });

      onProductsChange([...products, created]);
      resetForm();
      setShowForm(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "The dish could not be added.");
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = async (item: MenuItemRecord) => {
    if (busyId) return;
    setBusyId(item.id);
    setActionError("");

    try {
      const updated = await updateMenuItem(item.id, { active: !item.active });
      onProductsChange(products.map((product) => (product.id === item.id ? updated : product)));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Visibility could not be changed.");
    } finally {
      setBusyId(null);
    }
  };

  const liveCount = products.filter((product) => product.active).length;

  return (
    <div className={s.moduleWrap}>
      <div className={s.panelCard}>
        <div className={s.menuPanelHead}>
          <div>
            <h3>My Menu ({products.length} Treats)</h3>
            <p className={s.panelSub}>
              {liveCount} live on the digital menu. Toggle a dish off to hide it instantly on{" "}
              <Link href="/shafa-menu" style={{ color: "var(--pos-dark-caramel)", fontWeight: 700 }}>
                /shafa-menu
              </Link>
              .
            </p>
          </div>
          <button
            type="button"
            className={s.addDishBtn}
            onClick={() => {
              setShowForm((open) => !open);
              setFormError("");
            }}
          >
            {showForm ? "Close form" : "+ Add Dish"}
          </button>
        </div>

        {loading && <p className={s.menuNotice}>Loading the latest menu...</p>}
        {error && (
          <div className={s.menuAlert} role="alert">
            <span>{error}</span>
            <button type="button" className={s.resetOrderBtn} onClick={onReload}>
              Retry
            </button>
          </div>
        )}
        {actionError && (
          <p className={s.menuAlert} role="alert">
            {actionError}
          </p>
        )}

        {showForm && (
          <form className={s.menuForm} onSubmit={handleSubmit}>
            <div className={s.formGrid}>
              <label className={s.formField}>
                <span>Dish name</span>
                <input
                  value={draft.name}
                  onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))}
                  placeholder="e.g. Biscoff Brownie"
                  maxLength={120}
                  required
                />
              </label>
              <label className={s.formField}>
                <span>Category</span>
                <select
                  value={draft.cat}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      cat: event.target.value as MenuCategory,
                      isBlondie: event.target.value === "cakes" ? false : current.isBlondie,
                    }))
                  }
                >
                  <option value="brownies">Brownies</option>
                  <option value="cakes">Cakes</option>
                </select>
              </label>
              <label className={s.formField}>
                <span>Half price (₹)</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="decimal"
                  value={draft.half}
                  onChange={(event) => setDraft((current) => ({ ...current, half: event.target.value }))}
                  placeholder="499"
                  required
                />
              </label>
              <label className={s.formField}>
                <span>Full price (₹)</span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputMode="decimal"
                  value={draft.full}
                  onChange={(event) => setDraft((current) => ({ ...current, full: event.target.value }))}
                  placeholder="999"
                  required
                />
              </label>
              <label className={s.formField}>
                <span>Badge (optional)</span>
                <input
                  value={draft.badge}
                  onChange={(event) => setDraft((current) => ({ ...current, badge: event.target.value }))}
                  placeholder="New, Bestseller, Special"
                  maxLength={40}
                />
              </label>
              <label className={s.formCheck}>
                <input
                  type="checkbox"
                  checked={draft.isBlondie}
                  disabled={draft.cat !== "brownies"}
                  onChange={(event) =>
                    setDraft((current) => ({ ...current, isBlondie: event.target.checked }))
                  }
                />
                <span>Show in Blondies</span>
              </label>
            </div>

            <div className={s.photoField}>
              <div className={s.photoPreview}>
                {photoPreview ? (
                  <img src={photoPreview} alt="Selected dish photo preview" />
                ) : (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                )}
              </div>
              <div className={s.photoCopy}>
                <strong>Dish photo</strong>
                <p>JPG, PNG, or WEBP up to 5 MB. This photo appears on the digital menu.</p>
                <button type="button" className={s.uploadBtn} onClick={() => fileRef.current?.click()}>
                  {photoFile ? "Choose another photo" : "Upload photo"}
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className={s.fileInput}
                  onChange={(event) => handlePhotoChange(event.target.files?.[0])}
                />
              </div>
            </div>

            {formError && (
              <p className={s.formError} role="alert">
                {formError}
              </p>
            )}

            <div className={s.formActions}>
              <button type="submit" className={s.chargeBtn} disabled={saving}>
                {saving ? "Adding dish..." : "Add to Digital Menu"}
              </button>
              <button type="button" className={s.draftBtn} onClick={resetForm} disabled={saving}>
                Clear
              </button>
            </div>
          </form>
        )}

        <div className={s.orderList}>
          {products.map((item) => (
            <div
              key={item.id}
              className={`${s.menuRow} ${item.active ? "" : s.menuRowHidden}`}
            >
              <div className={s.menuThumb}>
                {item.photo ? (
                  <Image src={item.photo} alt="" fill sizes="56px" className={s.foodThumbImg} />
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M4 14h16v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
                    <path d="M4 14c0-2 2-3 4-3 1.5 0 2.5 1 4 1s2.5-1 4-1c2 0 4 1 4 3" />
                  </svg>
                )}
              </div>

              <div className={s.menuRowInfo}>
                <strong>{item.name}</strong>
                <small>
                  {item.isBlondie ? "Blondies" : item.cat === "cakes" ? "Cakes" : "Brownies"} · Half{" "}
                  {inr(item.half)} · Full {inr(item.full)}
                </small>
              </div>

              <div className={s.visibilityControl}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={item.active}
                  aria-label={`${item.active ? "Hide" : "Show"} ${item.name} on the digital menu`}
                  className={`${s.visibilitySwitch} ${item.active ? s.visibilitySwitchOn : ""}`}
                  onClick={() => toggleVisibility(item)}
                  disabled={busyId === item.id}
                >
                  <span />
                </button>
                <small>{busyId === item.id ? "Saving..." : item.active ? "Live" : "Hidden"}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
