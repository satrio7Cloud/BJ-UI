import { AlertCircle, CheckCircle2, Clock, ExternalLink, Image as ImageIcon, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
    createPaymentLinkToken,
    generateInvoiceApi,
    getAdminInvoiceByOrderId,
    type InvoiceData,
} from "../../../../../api/invoice";
import { getOrderActivity, getOrderDocuments, updateOrderStatus, verifyCustomerDocument, type OrderActivity, type OrderDocument } from "../../../../../api/order";
import Button from "../../../../../shared/components/Button";
import { buildPaymentUrl } from "../../../../../shared/utils/paymentLink";

interface Props {
    orderId: string;
    onStatusChange?: () => void;
}

export default function OrderActivityLog({ orderId, onStatusChange }: Props) {
    const [activity, setActivity] = useState<OrderActivity | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [status, setStatus] = useState("Pending");
    const [notes, setNotes] = useState("");
    const [error, setError] = useState<string | null>(null);

    const [documents, setDocuments] = useState<OrderDocument[]>([]);
    const [isDocLoading, setIsDocLoading] = useState(false);

    const [invoice, setInvoice] = useState<InvoiceData | null>(null);
    const [isGeneratingInvoice, setIsGeneratingInvoice] = useState(false);
    const [linkToken, setLinkToken] = useState<{ orderId: string; token: string } | null>(null);
    const paymentToken = linkToken?.orderId === orderId ? linkToken.token : null;

    const fetchActivity = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            const res = await getOrderActivity(orderId);
            if (res?.data) {
                setActivity(res.data);
                setStatus(res.data.status || "Pending");
            }
        } catch (err: unknown) {
            if (import.meta.env.DEV) console.error(err);
            setError("Gagal memuat log aktivitas");
        } finally {
            setIsLoading(false);
        }
    }, [orderId]);

    useEffect(() => {
        if (orderId) {
            fetchActivity();

            setIsDocLoading(true);
            getOrderDocuments(orderId)
                .then(docs => {
                    setDocuments(docs || []);
                })
                .catch(err => {
                    if (import.meta.env.DEV) console.error("Failed to fetch documents", err);
                })
                .finally(() => setIsDocLoading(false));

            getAdminInvoiceByOrderId(orderId)
                .then(res => {
                    if (res?.data) setInvoice(res.data);
                })
                .catch(err => {
                    // It's normal if invoice doesn't exist yet (404/400)
                    if (import.meta.env.DEV) console.log("Invoice not generated yet", err);
                });
        }
    }, [orderId, fetchActivity]);

    const handleUpdateStatus = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!status) return toast.error("Status harus dipilih!");

        try {
            setIsUpdating(true);
            await updateOrderStatus(orderId, { status, notes });
            toast.success("Status pesanan berhasil diperbarui!");
            setNotes("");
            fetchActivity(); // Refresh log
            if (onStatusChange) onStatusChange(); // Notify parent table to refresh
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Gagal memperbarui status");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleVerifyDocument = async (docId: string, currentStatus: boolean) => {
        try {
            await verifyCustomerDocument(docId, !currentStatus);
            toast.success(currentStatus ? "Verifikasi dokumen dibatalkan" : "Dokumen berhasil diverifikasi");
            // Refresh documents
            const docs = await getOrderDocuments(orderId);
            setDocuments(docs || []);
            if (onStatusChange) onStatusChange(); // Notify parent table to refresh
        } catch (error: unknown) {
            toast.error(error instanceof Error ? error.message : "Gagal mengubah status verifikasi dokumen");
        }
    };

    useEffect(() => {
        if (!orderId) return;
        let cancelled = false;
        createPaymentLinkToken(orderId)
            .then(res => {
                const token = res?.data?.token;
                if (!cancelled && token) {
                    setLinkToken({ orderId, token });
                }
            })
            .catch(err => {
                if (import.meta.env.DEV) console.warn("Gagal membuat token link pembayaran", err);
            });
        return () => {
            cancelled = true;
        };
    }, [orderId]);

    const handleGenerateInvoice = async () => {
        try {
            setIsGeneratingInvoice(true);
            let token = paymentToken;
            if (!token) {
                const tokenRes = await createPaymentLinkToken(orderId);
                token = tokenRes?.data?.token ?? null;
                if (token) {
                    setLinkToken({ orderId, token });
                }
            }
            if (!token) {
                throw new Error("Gagal menyiapkan tautan pembayaran.");
            }
            await generateInvoiceApi(orderId, token);
            toast.success("Tagihan berhasil dibuat!");

            // Fetch the newly created invoice
            const res = await getAdminInvoiceByOrderId(orderId);
            if (res?.data) setInvoice(res.data);

        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Gagal membuat tagihan");
        } finally {
            setIsGeneratingInvoice(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center p-8">
                <RefreshCw className="animate-spin text-blue-500" />
            </div>
        );
    }

    if (error || !activity) {
        return (
            <div className="p-6 text-center text-red-500 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <AlertCircle className="mx-auto mb-2" />
                <p>{error || "Data aktivitas tidak ditemukan"}</p>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Detail & Log Aktivitas Pesanan</h3>

            {/* CUSTOMER DOCUMENTS */}
            <div className="mb-8">
                <h4 className="font-semibold text-slate-800 dark:text-white mb-3">Dokumen Pelanggan</h4>
                {isDocLoading ? (
                    <p className="text-xs text-slate-400 flex items-center gap-2"><RefreshCw className="w-3 h-3 animate-spin" /> Memuat dokumen...</p>
                ) : documents.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {documents.map((doc) => (
                            <div key={doc.id} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden relative group bg-slate-50 dark:bg-slate-900/50">
                                <div className="flex justify-between items-center px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">{doc.document_type}</span>
                                    {doc.is_verified ? (
                                        <span className="flex items-center gap-1 text-[10px] text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full"><CheckCircle2 className="w-3 h-3" /> Verified</span>
                                    ) : (
                                        <span className="flex items-center gap-1 text-[10px] text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-0.5 rounded-full"><Clock className="w-3 h-3" /> Pending</span>
                                    )}
                                </div>
                                {doc.url ? (
                                    <div className="relative group/overlay overflow-hidden">
                                        <img src={doc.url} alt={doc.document_type} className="w-full h-32 object-cover" />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/overlay:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                                            <a
                                                href={doc.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-white text-xs font-medium gap-1.5 hover:text-blue-300 transition-colors bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm"
                                            >
                                                <ExternalLink size={14} /> Lihat Penuh
                                            </a>
                                            {!doc.is_verified && (
                                                <button
                                                    onClick={() => handleVerifyDocument(doc.id, doc.is_verified)}
                                                    className="flex items-center text-white text-xs font-bold gap-1.5 hover:text-white transition-colors bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg shadow-lg cursor-pointer"
                                                >
                                                    <CheckCircle2 size={14} /> Verifikasi
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-32 flex items-center justify-center text-slate-400 bg-slate-100 dark:bg-slate-800">
                                        <span className="text-xs">URL tidak tersedia</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center gap-2 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-slate-400 max-w-sm">
                        <ImageIcon size={20} />
                        <span className="text-xs">Tidak ada dokumen terlampir</span>
                    </div>
                )}
            </div>

            <hr className="border-slate-200 dark:border-slate-800 mb-8" />

            {/* Form Update Status */}
            <form onSubmit={handleUpdateStatus} className="mb-8 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-4 border border-slate-100 dark:border-slate-700">
                <h4 className="font-semibold text-slate-800 dark:text-white">Perbarui Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Ready">Ready</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Catatan (Opsional)</label>
                        <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Tambahkan catatan..."
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>
                <Button
                    type="submit"
                    variant="admin"
                    isLoading={isUpdating}
                    className="w-full sm:w-auto"
                >
                    Perbarui
                </Button>
            </form>

            {/* Invoice Management */}
            <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Tagihan & Pembayaran</h4>
                {!invoice ? (
                    <div>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">Pesanan ini belum memiliki tagihan. Pastikan dokumen pelanggan sudah lengkap dan valid sebelum membuat tagihan.</p>
                        <Button
                            variant="admin"
                            onClick={handleGenerateInvoice}
                            isLoading={isGeneratingInvoice}
                        >
                            Buat Tagihan (Generate Invoice)
                        </Button>
                    </div>
                ) : (
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Status Pembayaran:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${invoice.payment_status === "PAID" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                                {invoice.payment_status}
                            </span>
                        </div>

                        {(() => {
                            if (!paymentToken) {
                                return (
                                    <span className="text-xs text-blue-700 dark:text-blue-300">
                                        Menyiapkan tautan pembayaran...
                                    </span>
                                );
                            }
                            const cleanPhone = (invoice.customer_phone || "").replace(/\D/g, "");
                            const targetPhone = cleanPhone.startsWith("0") ? `62${cleanPhone.slice(1)}` : cleanPhone;
                            const paymentUrl = buildPaymentUrl(orderId, paymentToken);
                            const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(
                                `Halo ${invoice.customer_name || ""}, dokumen pesanan Anda telah kami verifikasi dan disetujui.\n\nSilakan selesaikan pembayaran resmi Anda melalui link berikut:\n${paymentUrl}\n\nTerima kasih.`
                            )}`;

                            return (
                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
                                >
                                    Kirim Link Bayar via WhatsApp
                                </a>
                            );
                        })()}
                    </div>
                )}
            </div>

            {/* Activity Timeline */}
            <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 space-y-6">
                {activity.history && activity.history.length > 0 ? (
                    activity.history.map((hist, idx) => (
                        <div key={idx} className="relative pl-6">
                            {/* Timeline Dot */}
                            <div className={`absolute -left-2.25 top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center ${idx === 0 ? "bg-blue-500" : "bg-slate-400"
                                }`} />

                            <div className="mb-1">
                                <span className={`font-bold text-sm ${idx === 0 ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"}`}>
                                    {hist.status}
                                </span>
                                <span className="text-xs text-slate-400 ml-3">
                                    {new Date(hist.created_at).toLocaleString("id-ID", {
                                        day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
                                    })}
                                </span>
                            </div>

                            {hist.notes && (
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                    {hist.notes}
                                </p>
                            )}
                        </div>
                    ))
                ) : (
                    <p className="pl-6 text-sm text-slate-500">Belum ada aktivitas tercatat.</p>
                )}
            </div>
        </div>
    );
}
