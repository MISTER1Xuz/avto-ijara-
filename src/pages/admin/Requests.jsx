import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCars } from '../../context/CarContext.jsx';
import { useToast } from '../../components/Toast.jsx';
import { formatCurrency, formatDate } from '../../utils/calculations.js';

export default function Requests() {
  const { requests, approveRequest, rejectRequest } = useCars();
  const { addNotification } = useAuth();
  const { showToast } = useToast();
  const { adminSearch } = useOutletContext() || {};

  const [filterTab, setFilterTab] = useState('all');

  const filteredRequests = useMemo(() => {
    const q = (adminSearch || '').trim().toLowerCase();
    return requests.filter((req) => {
      const matchesSearch =
        !q ||
        req.id?.toLowerCase().includes(q) ||
        req.customerName?.toLowerCase().includes(q) ||
        req.carName?.toLowerCase().includes(q) ||
        req.phone?.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (filterTab === 'Pending') return req.status === 'Pending';
      if (filterTab === 'Approved') return req.status === 'Approved';
      if (filterTab === 'Rejected') return req.status === 'Rejected';
      if (filterTab === 'car_submission') return req.type === 'car_submission';
      if (filterTab === 'rental') return req.type === 'rental';
      return true;
    });
  }, [requests, filterTab, adminSearch]);

  const handleApprove = (req) => {
    const res = approveRequest(req.id);
    if (!res.success) return;

    if (req.type === 'car_submission') {
      addNotification({
        title: `Avtomobil tasdiqlandi (${req.id})`,
        message: `${req.carName} umumiy katalogga muvaffaqiyatli qo'shildi.`,
        target: 'all',
      });
      showToast(
        `${req.carName} tasdiqlandi va katalogga qo'shildi!`,
        'success'
      );
    } else {
      addNotification({
        title: `Buyurtma tasdiqlandi (${req.id})`,
        message: `${req.customerName} uchun ijara buyurtmasi tasdiqlandi.`,
        target: 'all',
      });
      showToast(`Buyurtma (${req.id}) tasdiqlandi!`, 'success');
    }
  };

  const handleReject = (req) => {
    const res = rejectRequest(req.id);
    if (!res.success) return;
    showToast(`Ariza (${req.id}) rad etildi.`, 'info');
  };

  const tabs = [
    { id: 'all', label: `Barchasi (${requests.length})` },
    {
      id: 'Pending',
      label: `Pending (${requests.filter((r) => r.status === 'Pending').length})`,
    },
    {
      id: 'Approved',
      label: `Approved (${requests.filter((r) => r.status === 'Approved').length})`,
    },
    {
      id: 'Rejected',
      label: `Rejected (${requests.filter((r) => r.status === 'Rejected').length})`,
    },
    { id: 'car_submission', label: 'Avtomobil takliflari' },
    { id: 'rental', label: 'Ijara buyurtmalari' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Mijoz arizalari (Client Requests)
        </h1>
        <p className="text-sm text-slate-500">
          Avtomobil takliflarini tasdiqlasangiz, avtomobil avtomatik ravishda
          umumiy katalogga qo'shiladi.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-white rounded-xl border border-slate-200 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterTab(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterTab === tab.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <p className="font-display text-base font-semibold text-slate-900">
            Ushbu bo'limda arizalar yo'q
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Mijozlar buyurtma yoki avtomobil taklifini yuborganda bu yerda
            ko'rinadi.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredRequests.map((req) => {
            const isPending = req.status === 'Pending';
            return (
              <div
                key={req.id}
                className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col lg:flex-row gap-5 items-start lg:items-center justify-between"
              >
                <div className="flex flex-col sm:flex-row gap-4 flex-1 min-w-0">
                  <img
                    src={req.carImage}
                    alt={req.carName}
                    referrerPolicy="no-referrer"
                    className="w-full sm:w-36 h-24 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                  />

                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono-num font-bold text-slate-900">
                        {req.id}
                      </span>
                      <span>·</span>
                      <span>
                        {req.type === 'car_submission'
                          ? 'Avtomobil taklifi'
                          : 'Ijara buyurtmasi'}
                      </span>
                      <span>·</span>
                      <span>{formatDate(req.createdAt)}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {req.carName}{' '}
                      {req.year && (
                        <span className="text-sm font-normal text-slate-500">
                          ({req.year})
                        </span>
                      )}
                    </h3>

                    <p className="text-xs text-slate-700">
                      <span className="font-semibold">Mijoz:</span>{' '}
                      {req.customerName} ·{' '}
                      <span className="font-mono-num">{req.phone}</span>
                    </p>

                    <p className="text-sm text-slate-600 line-clamp-2">
                      {req.description}
                    </p>
                  </div>
                </div>

                {/* Price, Status & Actions */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                  <div className="text-left lg:text-right">
                    <p className="font-mono-num text-base font-bold text-slate-950">
                      {req.type === 'rental'
                        ? formatCurrency(req.totalAmount)
                        : `${formatCurrency(req.dailyPrice)} / kun`}
                    </p>
                    <p
                      className={`text-xs font-bold mt-0.5 ${
                        req.status === 'Approved'
                          ? 'text-emerald-700'
                          : req.status === 'Rejected'
                            ? 'text-rose-700'
                            : 'text-amber-700'
                      }`}
                    >
                      Status: {req.status}
                    </p>
                  </div>

                  {isPending && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleApprove(req)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Tasdiqlash</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReject(req)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Rad etish</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
