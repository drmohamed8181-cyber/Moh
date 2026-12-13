"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, EyeOff, Check, X, Save, Quote, ArrowUp, ArrowDown } from "lucide-react";

type Status = "PENDING" | "APPROVED" | "HIDDEN";

interface Item {
  id: string;
  quote: string;
  name: string;
  practice: string | null;
  location: string | null;
  purchase: string | null;
  productMatch: string | null;
  email: string | null;
  status: string;
  source: string;
  consent: boolean;
  order: number;
  createdAt: string;
}

const STATUS_LABEL: Record<Status, string> = { PENDING: "Waiting for approval", APPROVED: "Approved (on website)", HIDDEN: "Hidden" };
const STATUS_STYLE: Record<Status, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  APPROVED: "bg-green-50 text-green-700 border-green-200",
  HIDDEN: "bg-gray-100 text-gray-600 border-gray-200",
};
const FILTERS: { key: "ALL" | Status; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "PENDING", label: "Waiting for approval" },
  { key: "APPROVED", label: "Approved" },
  { key: "HIDDEN", label: "Hidden" },
];

const EMPTY = { quote: "", name: "", practice: "", location: "", purchase: "", productMatch: "", email: "" };
const inputClass = "w-full px-3 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500";

export default function TestimonialsManager({ initial }: { initial: Item[] }) {
  const [items, setItems] = useState<Item[]>(initial);
  const [filter, setFilter] = useState<"ALL" | Status>("ALL");
  const [editing, setEditing] = useState<Item | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const pendingCount = items.filter((i) => i.status === "PENDING").length;
  const visible = filter === "ALL" ? items : items.filter((i) => i.status === filter);

  const update = async (id: string, data: Record<string, unknown>, message: string) => {
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) { toast.error("Could not save. Please try again."); return null; }
    const saved: Item = await res.json();
    setItems((list) => list.map((i) => (i.id === id ? { ...saved, createdAt: i.createdAt } : i)));
    toast.success(message);
    return saved;
  };

  const setStatus = (item: Item, status: Status) =>
    update(item.id, { status }, status === "APPROVED" ? "Approved: now on the website" : status === "HIDDEN" ? "Hidden from the website" : "Saved");

  const remove = async (id: string) => {
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    setConfirmDelete(null);
    if (!res.ok) { toast.error("Could not delete. Please try again."); return; }
    setItems((list) => list.filter((i) => i.id !== id));
    toast.success("Testimonial deleted");
  };

  // Move one place up or down and save the new order of everything that moved.
  const move = async (index: number, to: number) => {
    const list = [...items];
    const [moved] = list.splice(index, 1);
    list.splice(to, 0, moved);
    const reordered = list.map((item, order) => ({ ...item, order }));
    setItems(reordered);
    const changed = reordered.filter((item) => items.find((x) => x.id === item.id)?.order !== item.order);
    await Promise.all(changed.map((item) => fetch(`/api/admin/testimonials/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order: item.order }),
    })));
  };

  const openNew = () => { setEditing(null); setForm(EMPTY); setShowModal(true); };
  const openEdit = (item: Item) => {
    setEditing(item);
    setForm({
      quote: item.quote, name: item.name, practice: item.practice ?? "", location: item.location ?? "",
      purchase: item.purchase ?? "", productMatch: item.productMatch ?? "", email: item.email ?? "",
    });
    setShowModal(true);
  };

  const save = async () => {
    if (!form.quote.trim() || !form.name.trim()) { toast.error("Text and name are required"); return; }
    setSaving(true);
    try {
      if (editing) {
        if (await update(editing.id, form, "Testimonial updated")) setShowModal(false);
      } else {
        const res = await fetch("/api/admin/testimonials", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, order: items.length }),
        });
        if (!res.ok) { toast.error("Could not save. Please try again."); return; }
        const created: Item = await res.json();
        setItems((list) => [...list, created]);
        toast.success("Testimonial added to the website");
        setShowModal(false);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter testimonials">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-full text-sm border ${filter === f.key ? "bg-primary-600 text-white border-primary-600" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"}`}
            >
              {f.label}
              {f.key === "PENDING" && pendingCount > 0 && (
                <span className="ml-1.5 rounded-full bg-amber-500 px-1.5 text-xs text-white">{pendingCount}</span>
              )}
            </button>
          ))}
        </div>
        <button type="button" onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700">
          <Plus size={16} /> Add testimonial
        </button>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">
          No testimonials here.
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((item) => {
            const status = (item.status as Status) in STATUS_LABEL ? (item.status as Status) : "PENDING";
            const index = items.findIndex((i) => i.id === item.id);
            return (
              <li key={item.id} className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[status]}`}>{STATUS_LABEL[status]}</span>
                      <span className="text-xs text-gray-400">
                        {item.source === "CUSTOMER" ? "Sent by customer from the website" : "Added by you"} ·{" "}
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-800 leading-relaxed flex gap-2">
                      <Quote size={16} className="mt-1 flex-shrink-0 text-primary-500" aria-hidden="true" />
                      <span>{item.quote}</span>
                    </p>
                    <p className="mt-3 text-sm">
                      <span className="font-semibold text-gray-900">{item.name}</span>
                      {(item.practice || item.location) && (
                        <span className="text-gray-500"> · {[item.practice, item.location].filter(Boolean).join(", ")}</span>
                      )}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.purchase && <>Purchased: {item.purchase} · </>}
                      {item.productMatch ? <>Also on product pages matching “{item.productMatch}”</> : "Homepage only"}
                      {item.email && <> · Private email: {item.email}</>}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {status !== "APPROVED" && (
                      <button type="button" onClick={() => setStatus(item, "APPROVED")} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700">
                        <Check size={15} /> {status === "PENDING" ? "Approve" : "Show"}
                      </button>
                    )}
                    {status === "APPROVED" && (
                      <button type="button" onClick={() => setStatus(item, "HIDDEN")} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm text-gray-700 hover:bg-gray-50">
                        <EyeOff size={15} /> Hide
                      </button>
                    )}
                    {status === "PENDING" && (
                      <button type="button" onClick={() => setStatus(item, "HIDDEN")} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm text-gray-700 hover:bg-gray-50">
                        <EyeOff size={15} /> Keep hidden
                      </button>
                    )}
                    <button type="button" onClick={() => openEdit(item)} aria-label={`Edit testimonial from ${item.name}`} className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg">
                      <Pencil size={16} />
                    </button>
                    {filter === "ALL" && (
                      <>
                        <button type="button" disabled={index === 0} onClick={() => move(index, index - 1)} aria-label={`Move testimonial from ${item.name} up`} className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg disabled:opacity-30">
                          <ArrowUp size={16} />
                        </button>
                        <button type="button" disabled={index === items.length - 1} onClick={() => move(index, index + 1)} aria-label={`Move testimonial from ${item.name} down`} className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg disabled:opacity-30">
                          <ArrowDown size={16} />
                        </button>
                      </>
                    )}
                    {confirmDelete === item.id ? (
                      <span className="flex items-center gap-1.5 text-sm">
                        <span className="text-gray-600">Delete for good?</span>
                        <button type="button" onClick={() => remove(item.id)} className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700">Delete</button>
                        <button type="button" onClick={() => setConfirmDelete(null)} className="px-2.5 py-1.5 rounded-lg border text-gray-700 hover:bg-gray-50">Cancel</button>
                      </span>
                    ) : (
                      <button type="button" onClick={() => setConfirmDelete(item.id)} aria-label={`Delete testimonial from ${item.name}`} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="testimonial-modal-title">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[calc(100vh-2rem)] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 id="testimonial-modal-title" className="font-bold text-gray-900">{editing ? "Edit testimonial" : "Add testimonial"}</h3>
              <button type="button" onClick={() => setShowModal(false)} aria-label="Close" className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto">
              {!editing && (
                <p className="rounded-xl bg-amber-50 border border-amber-100 p-3 text-xs text-amber-800">
                  Add only a real customer&apos;s own words, with their permission to show their name. A testimonial you add here goes on the website straight away.
                </p>
              )}
              <div>
                <label htmlFor="tm-quote" className="block text-sm font-medium text-gray-700 mb-1.5">Testimonial text *</label>
                <textarea id="tm-quote" rows={4} maxLength={1000} value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className={inputClass + " resize-y"} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="tm-name" className="block text-sm font-medium text-gray-700 mb-1.5">Name shown *</label>
                  <input id="tm-name" maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} placeholder="Dr. Jane S." />
                </div>
                <div>
                  <label htmlFor="tm-practice" className="block text-sm font-medium text-gray-700 mb-1.5">Practice</label>
                  <input id="tm-practice" maxLength={120} value={form.practice} onChange={(e) => setForm({ ...form, practice: e.target.value })} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="tm-location" className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                  <input id="tm-location" maxLength={120} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} placeholder="City, Country" />
                </div>
                <div>
                  <label htmlFor="tm-purchase" className="block text-sm font-medium text-gray-700 mb-1.5">Purchased</label>
                  <input id="tm-purchase" maxLength={120} value={form.purchase} onChange={(e) => setForm({ ...form, purchase: e.target.value })} className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="tm-match" className="block text-sm font-medium text-gray-700 mb-1.5">Also show on product pages named</label>
                <input id="tm-match" maxLength={120} value={form.productMatch} onChange={(e) => setForm({ ...form, productMatch: e.target.value })} className={inputClass} placeholder="e.g. R5 dental chair (leave empty for homepage only)" />
                <p className="mt-1 text-xs text-gray-500">Shown on every product whose name contains all these words.</p>
              </div>
              <div>
                <label htmlFor="tm-email" className="block text-sm font-medium text-gray-700 mb-1.5">Customer email (private, never shown)</label>
                <input id="tm-email" type="email" maxLength={200} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-2.5 border rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
              <button type="button" onClick={save} disabled={saving} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 disabled:opacity-60">
                <Save size={15} />{saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
