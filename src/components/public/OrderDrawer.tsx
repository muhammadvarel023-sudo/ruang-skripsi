"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  Send,
  MessageCircle,
  Loader2,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Landmark,
  Wallet,
} from "lucide-react";
import type {
  CategoryDTO,
  OrderDTO,
  PackageDTO,
  PaymentPlan,
  SiteSettings,
} from "@/lib/types";
import {
  buildContactMessage,
  buildLineUrl,
  buildTelegramUrl,
  formatPaymentPlanLabel,
  formatRupiah,
} from "@/lib/format";
import { APPLE_EASE, APPLE_SPRING } from "@/lib/motion";

interface OrderDrawerProps {
  selected: { pkg: PackageDTO; category: CategoryDTO } | null;
  settings: SiteSettings;
  onClose: () => void;
}

const BANDUNG_CAMPUSES = [
  "Universitas Telkom",
  "Universitas Padjadjaran (UNPAD)",
  "Universitas Pendidikan Indonesia (UPI)",
  "Institut Teknologi Bandung (ITB)",
  "UIN Sunan Gunung Djati Bandung",
  "Universitas Islam Bandung (UNISBA)",
  "Universitas Pasundan (UNPAS)",
  "Universitas Komputer Indonesia (UNIKOM)",
  "Universitas Widyatama (UTama)",
  "Universitas Katolik Parahyangan (UNPAR)",
  "Universitas Kristen Maranatha",
  "Universitas Sangga Buana (USB YPKP)",
  "Universitas ARS Bandung",
  "Universitas Muhammadiyah Bandung (UM Bandung)",
  "Universitas Bale Bandung (UNIBBA)",
  "Kampus Lainnya di Bandung",
];

const QUALITATIVE_APPROACHES = [
  "Studi Kasus",
  "Fenomenologi",
  "Analisis Wacana / Framing",
  "Semiotika",
  "Etnografi / Netnografi",
  "Deskriptif Kualitatif",
  "Belum Yakin (Butuh Diskusi)",
];

export function OrderDrawer({
  selected,
  settings,
  onClose,
}: OrderDrawerProps) {
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan>("DP_50");
  const [campusName, setCampusName] = useState(BANDUNG_CAMPUSES[0]);
  const [studentName, setStudentName] = useState("");
  const [major, setMajor] = useState("");
  const [contactHandle, setContactHandle] = useState("");
  const [researchType, setResearchType] = useState(QUALITATIVE_APPROACHES[0]);
  const [topicOrTitle, setTopicOrTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<OrderDTO | null>(null);
  const [payMethodTab, setPayMethodTab] = useState<"QRIS" | "TRANSFER">("QRIS");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (selected) {
      setPaymentPlan("DP_50");
      setAgreedTerms(false);
      setError(null);
      setCreatedOrder(null);
      setCopiedKey(null);
      setPayMethodTab(settings.qris_image_url ? "QRIS" : "TRANSFER");
    }
  }, [selected, settings.qris_image_url]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected, onClose]);

  const totalPrice = selected
    ? selected.pkg.discountPrice && selected.pkg.discountPrice < selected.pkg.price
      ? selected.pkg.discountPrice
      : selected.pkg.price
    : 0;
  const dueNow =
    paymentPlan === "DP_50" ? Math.ceil(totalPrice / 2) : totalPrice;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: selected.pkg.id,
          campusName,
          paymentPlan,
          studentName,
          major,
          whatsapp: contactHandle,
          researchType,
          topicOrTitle,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Terjadi kesalahan saat mengirim permintaan.");
        return;
      }
      setCreatedOrder(data.order);
    } catch {
      setError("Koneksi bermasalah. Silakan coba beberapa saat lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  const formattedMessage = createdOrder
    ? buildContactMessage(settings.wa_template, {
        orderCode: createdOrder.orderCode,
        studentName: createdOrder.studentName,
        campusName: createdOrder.campusName,
        major: createdOrder.major,
        categoryName: createdOrder.categoryNameSnapshot,
        packageName: createdOrder.packageNameSnapshot,
        price: createdOrder.priceSnapshot,
        paymentPlan: createdOrder.paymentPlan,
        amountDueNow: createdOrder.amountDueNow,
        researchType: createdOrder.researchType,
        topicOrTitle: createdOrder.topicOrTitle,
      })
    : "";

  const telegramUrl =
    createdOrder && settings.admin_telegram.trim()
      ? buildTelegramUrl(settings.admin_telegram, formattedMessage)
      : null;

  const lineUrl =
    createdOrder && settings.admin_line.trim()
      ? buildLineUrl(settings.admin_line)
      : null;

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <AnimatePresence>
      {selected && (
        <div className="fixed inset-0 z-[400] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: APPLE_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/55"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-package-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={APPLE_SPRING}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-rule bg-paper text-ink shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-ink px-6 py-4 text-paper-2">
              <div>
                <p className="text-xs font-semibold text-[var(--color-peach)]">
                  {createdOrder
                    ? "Langkah 2 dari 2: Pembayaran & Konfirmasi"
                    : "Langkah 1 dari 2: Biodata & Skema Bayar"}
                </p>
                <h3
                  id="drawer-package-title"
                  className="mt-0.5 font-display text-lg font-semibold text-paper-2"
                >
                  {selected.pkg.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-paper-2/10 text-paper-2 transition-colors duration-150 hover:bg-accent active:translate-y-px cursor-pointer"
                aria-label="Tutup panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {!createdOrder ? (
                  <motion.form
                    key="order-form"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: APPLE_EASE }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Package & Flat Total Summary */}
                    <div className="border-b border-rule pb-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold text-accent">
                            {selected.category.name}
                          </span>
                          <p className="mt-0.5 font-display text-lg font-semibold text-ink">
                            {selected.pkg.name}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="num font-display text-2xl font-semibold text-ink">
                            {formatRupiah(totalPrice)}
                          </span>
                          <p className="text-xs font-medium text-muted">
                            Tarif flat Bandung
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Unified Bandung Campus Selector */}
                    <div>
                      <label
                        htmlFor="order-campus-name"
                        className="mb-1.5 block text-xs font-semibold text-ink"
                      >
                        Asal Kampus (Bandung) <span className="text-error">*</span>
                      </label>
                      <select
                        id="order-campus-name"
                        required
                        value={campusName}
                        onChange={(e) => setCampusName(e.target.value)}
                        className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        {BANDUNG_CAMPUSES.map((campus) => (
                          <option key={campus} value={campus}>
                            {campus}
                          </option>
                        ))}
                      </select>
                      <p className="mt-1 text-xs text-muted">
                        Tarif flat berlaku sama untuk seluruh kampus wilayah Bandung.
                      </p>
                    </div>

                    {/* Payment Plan Selector */}
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-ink">
                        Skema Pembayaran <span className="text-error">*</span>
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setPaymentPlan("DP_50")}
                          className={`whitespace-nowrap rounded-[10px] border p-3 text-left transition-colors duration-150 active:translate-y-px cursor-pointer ${
                            paymentPlan === "DP_50"
                              ? "border-accent bg-paper-3/65 text-ink"
                              : "border-rule bg-paper-2 text-ink hover:border-accent/60"
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span className="text-xs font-semibold">DP 50% Dulu</span>
                            <Wallet className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          </span>
                          <span className="num mt-1 block font-display text-xl font-semibold text-accent">
                            {formatRupiah(Math.ceil(totalPrice / 2))}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted">
                            Lock jadwal sesi 1
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentPlan("FULL")}
                          className={`whitespace-nowrap rounded-[10px] border p-3 text-left transition-colors duration-150 active:translate-y-px cursor-pointer ${
                            paymentPlan === "FULL"
                              ? "border-accent bg-paper-3/65 text-ink"
                              : "border-rule bg-paper-2 text-ink hover:border-accent/60"
                          }`}
                        >
                          <span className="flex items-center justify-between">
                            <span className="text-xs font-semibold">Bayar Lunas</span>
                            <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          </span>
                          <span className="num mt-1 block font-display text-xl font-semibold text-ink">
                            {formatRupiah(totalPrice)}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted">
                            Sekali bayar beres
                          </span>
                        </button>
                      </div>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-[8px] border border-error bg-error/10 px-4 py-3 text-xs font-semibold text-error"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-student-name"
                          className="mb-1.5 block text-xs font-semibold text-ink"
                        >
                          Nama Lengkap <span className="text-error">*</span>
                        </label>
                        <input
                          id="order-student-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Contoh: Nadia Kartika"
                          className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-major"
                          className="mb-1.5 block text-xs font-semibold text-ink"
                        >
                          Prodi / Konsentrasi <span className="text-error">*</span>
                        </label>
                        <input
                          id="order-major"
                          type="text"
                          required
                          value={major}
                          onChange={(e) => setMajor(e.target.value)}
                          placeholder="Cth: Public Relations / Ilmu Komunikasi"
                          className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-contact"
                          className="mb-1.5 block text-xs font-semibold text-ink"
                        >
                          Telegram / ID LINE <span className="text-error">*</span>
                        </label>
                        <input
                          id="order-contact"
                          type="text"
                          required
                          value={contactHandle}
                          onChange={(e) => setContactHandle(e.target.value)}
                          placeholder="Cth: @nadiakartika"
                          className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-research-type"
                          className="mb-1.5 block text-xs font-semibold text-ink"
                        >
                          Pendekatan Kualitatif
                        </label>
                        <select
                          id="order-research-type"
                          value={researchType}
                          onChange={(e) => setResearchType(e.target.value)}
                          className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          {QUALITATIVE_APPROACHES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-topic"
                        className="mb-1.5 block text-xs font-semibold text-ink"
                      >
                        Topik / Rancangan Judul <span className="text-error">*</span>
                      </label>
                      <input
                        id="order-topic"
                        type="text"
                        required
                        value={topicOrTitle}
                        onChange={(e) => setTopicOrTitle(e.target.value)}
                        placeholder="Tulis fenomena atau judul sementaramu"
                        className="min-h-[44px] w-full rounded-[8px] border border-rule bg-paper-2 px-3 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="mb-1.5 block text-xs font-semibold text-ink"
                      >
                        Catatan Tambahan (Opsional)
                      </label>
                      <textarea
                        id="order-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Progres atau revisi singkat dari dosen"
                        className="w-full resize-none rounded-[8px] border border-rule bg-paper-2 px-3 py-2.5 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 border-t border-rule pt-4 text-xs leading-relaxed text-ink-2 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                      />
                      <span>
                        Saya memahami bahwa layanan ini adalah{" "}
                        <strong className="text-ink">
                          pendampingan akademik (bukan joki)
                        </strong>
                        , keputusan ACC berada di tangan dosen pembimbing,
                        reschedule gratis maks. H-1 (1x), dan pembayaran untuk
                        sesi yang sudah berjalan bersifat{" "}
                        <strong className="text-ink">non-refundable</strong>{" "}
                        (untuk DP 50%, bebas tidak melanjutkan sesi berikutnya
                        tanpa melunasi sisa).
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting || !agreedTerms}
                      className="btn-primary w-full justify-center whitespace-nowrap"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Menyiapkan Pembayaran…</span>
                        </>
                      ) : (
                        <span>Lanjut Pembayaran ({formatRupiah(dueNow)})</span>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="order-success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: APPLE_EASE }}
                    className="space-y-4"
                  >
                    <div className="rounded-[12px] bg-ink p-5 text-paper-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--color-peach)]">
                          Kode Pesanan
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText("code", createdOrder.orderCode)}
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-paper-2/15 px-3 py-1 text-xs font-semibold text-paper-2 transition-colors duration-150 hover:bg-accent active:translate-y-px cursor-pointer"
                        >
                          <span className="num">{createdOrder.orderCode}</span>
                          {copiedKey === "code" ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <div className="mt-4 border-t border-paper-2/15 pt-4">
                        <p className="text-xs text-paper-2/75">
                          {formatPaymentPlanLabel(createdOrder.paymentPlan)}
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-3">
                          <span className="num font-display text-2xl font-semibold text-[var(--color-peach)]">
                            {formatRupiah(createdOrder.amountDueNow)}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText("amount", String(createdOrder.amountDueNow))
                            }
                            className="inline-flex items-center gap-1 rounded-[8px] bg-paper-2/15 px-3 py-1.5 text-xs font-semibold text-paper-2 transition-colors duration-150 hover:bg-accent active:translate-y-px cursor-pointer"
                          >
                            {copiedKey === "amount" ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                <span>Salin Nominal</span>
                              </>
                            )}
                          </button>
                        </div>
                        {createdOrder.paymentPlan === "DP_50" && (
                          <p className="mt-1.5 text-xs text-paper-2/75">
                            Total paket {formatRupiah(createdOrder.priceSnapshot)} (pelunasan
                            sisa 50% sebelum sesi lanjutan).
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="surface-card p-4">
                      <div className="grid grid-cols-2 gap-1.5 border-b border-rule pb-3">
                        <button
                          type="button"
                          onClick={() => setPayMethodTab("QRIS")}
                          className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-[8px] text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                            payMethodTab === "QRIS"
                              ? "bg-accent text-accent-ink"
                              : "bg-paper text-ink-2 hover:text-ink"
                          }`}
                        >
                          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                          QRIS
                        </button>
                        <button
                          type="button"
                          onClick={() => setPayMethodTab("TRANSFER")}
                          className={`flex min-h-[40px] items-center justify-center gap-1.5 rounded-[8px] text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                            payMethodTab === "TRANSFER"
                              ? "bg-accent text-accent-ink"
                              : "bg-paper text-ink-2 hover:text-ink"
                          }`}
                        >
                          <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                          Transfer / E-Wallet
                        </button>
                      </div>

                      {payMethodTab === "QRIS" ? (
                        <div className="mt-4 text-center">
                          {settings.qris_image_url ? (
                            <>
                              <div className="mx-auto inline-block rounded-[8px] border border-rule bg-paper-2 p-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={settings.qris_image_url}
                                  alt="QRIS Pembayaran TelisikRiset"
                                  width={256}
                                  height={256}
                                  className="mx-auto max-h-64 w-auto object-contain"
                                />
                              </div>
                              {settings.qris_merchant_name && (
                                <p className="mt-2.5 text-xs font-semibold text-ink">
                                  QRIS resmi a.n.{" "}
                                  <span className="text-accent">
                                    {settings.qris_merchant_name}
                                  </span>
                                </p>
                              )}
                            </>
                          ) : (
                            <div className="rounded-[8px] border border-dashed border-rule bg-paper px-4 py-6 text-xs text-muted">
                              QRIS belum diunggah admin. Pilih tab{" "}
                              <strong>Transfer / E-Wallet</strong> atau konfirmasi via chat.
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="mt-4 space-y-2.5 text-xs">
                          <div className="flex justify-between gap-3">
                            <span className="text-muted">Bank / E-Wallet</span>
                            <span className="font-semibold text-ink">
                              {settings.bank_name || "Konfirmasi via chat"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-muted">No. Rekening</span>
                            <div className="flex items-center gap-1.5">
                              <span className="num font-semibold text-ink">
                                {settings.bank_account_number || "-"}
                              </span>
                              {settings.bank_account_number && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    copyText("rek", settings.bank_account_number)
                                  }
                                  className="rounded-[6px] border border-rule bg-paper px-2 py-0.5 text-xs font-semibold text-ink cursor-pointer"
                                >
                                  {copiedKey === "rek" ? "Disalin" : "Salin"}
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span className="text-muted">Atas Nama</span>
                            <span className="font-semibold text-ink">
                              {settings.bank_account_holder || "-"}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {telegramUrl && (
                        <a
                          href={telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full justify-center whitespace-nowrap"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Konfirmasi via Telegram</span>
                        </a>
                      )}

                      {lineUrl && (
                        <a
                          href={lineUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ink w-full justify-center whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Konfirmasi via LINE ({settings.admin_line})</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => copyText("msg", formattedMessage)}
                        className="btn-quiet w-full justify-center whitespace-nowrap text-xs"
                      >
                        {copiedKey === "msg" ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent" />
                            <span>Format Pesan Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Format Konfirmasi</span>
                          </>
                        )}
                      </button>

                      <Link
                        href={`/pesanan/${createdOrder.orderCode}`}
                        className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-semibold text-accent hover:underline"
                      >
                        <span>Buka Halaman Invoice</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
