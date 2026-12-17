import { useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCars } from '../../context/CarContext.jsx';
import { CAR_CATEGORIES } from '../../data/cars.js';
import { formatCurrency, formatDate } from '../../utils/calculations.js';

export default function Dashboard() {
  const { users } = useAuth();
  const { cars, requests } = useCars();
  const { adminSearch } = useOutletContext() || {};

  const metrics = useMemo(() => {
    const totalCars = cars.length;
    const totalUsers = users.length;
    const totalRequests = requests.length;
    const pendingRequests = requests.filter((r) => r.status === 'Pending').length;
    const approvedRequests = requests.filter((r) => r.status === 'Approved').length;
    const rejectedRequests = requests.filter((r) => r.status === 'Rejected').length;

    const totalRevenue = requests
      .filter((r) => r.status === 'Approved' && r.type === 'rental')
      .reduce((sum, r) => sum + (Number(r.totalAmount) || 0), 0);

    return {
      totalCars,
      totalUsers,
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      totalRevenue,
    };
  }, [cars, users, requests]);

  const categoryBreakdown = useMemo(() => {
    const maxCount = Math.max(1, cars.length);
    return CAR_CATEGORIES.map((cat) => {
      const count = cars.filter((c) => c.category === cat).length;
      return {
        category: cat,
        count,
        percent: Math.round((count / maxCount) * 100),
      };
    });
  }, [cars]);

  const recentRequests = useMemo(() => {
    const q = (adminSearch || '').trim().toLowerCase();
    const list = q
      ? requests.filter(
          (r) =>
            r.carName?.toLowerCase().includes(q) ||
            r.customerName?.toLowerCase().includes(q) ||
            r.id?.toLowerCase().includes(q)
        )
      : requests;
    return list.slice(0, 6);
  }, [requests, adminSearch]);

  const kpiCards = [
    {
      label: 'Total Cars',
      sub: 'Katalogdagi avtomobillar',
      value: metrics.totalCars,
      icon: Car,
      tone: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'Total Users',
      sub: "Ro'yxatdan o'tganlar",
      value: metrics.totalUsers,
      icon: Users,
      tone: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Total Requests',
      sub: 'Barcha arizalar',
      value: metrics.totalRequests,
      icon: ClipboardList,
      tone: 'text-slate-700 bg-slate-100',
    },
    {
      label: 'Pending Requests',
      sub: 'Kutilayotgan arizalar',
      value: metrics.pendingRequests,
      icon: Clock,
      tone: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Approved Requests',
      sub: 'Tasdiqlangan arizalar',
      value: metrics.approvedRequests,
      icon: CheckCircle2,
      tone: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Total Revenue',
      sub: 'Tasdiqlangan tushum',
      value: formatCurrency(metrics.totalRevenue),
      icon: DollarSign,
      tone: 'text-emerald-700 bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Dashboard Umumiy Ko'rinishi
          </h1>
          <p className="text-sm text-slate-500">
            Barcha ko'rsatkichlar localStorage ma'lumotlaridan real vaqtda
            hisoblanadi.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/add-car"
            className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors"
          >
            + Yangi avtomobil
          </Link>
          <Link
            to="/admin/requests"
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors"
          >
            Arizalarni ko'rish
          </Link>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {card.label}
                </p>
                <p className="mt-1 font-mono-num text-2xl font-bold text-slate-950">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.sub}</p>
              </div>
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.tone}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Distribution */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              Avtopark tarkibi (kategoriyalar)
            </h2>
            <Link
              to="/admin/cars"
              className="text-xs font-semibold text-sky-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Barchasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {categoryBreakdown.map((item) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700">
                    {item.category}
                  </span>
                  <span className="font-mono-num font-semibold text-slate-900">
                    {item.count} ta
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${item.percent}%` }}
                    className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-lg bg-amber-50">
              <p className="font-mono-num text-base font-bold text-amber-800">
                {metrics.pendingRequests}
              </p>
              <p className="text-[11px] text-amber-700">Pending</p>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50">
              <p className="font-mono-num text-base font-bold text-emerald-800">
                {metrics.approvedRequests}
              </p>
              <p className="text-[11px] text-emerald-700">Approved</p>
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50">
              <p className="font-mono-num text-base font-bold text-rose-800">
                {metrics.rejectedRequests}
              </p>
              <p className="text-[11px] text-rose-700">Rejected</p>
            </div>
          </div>
        </div>

        {/* Recent Requests */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-base font-bold text-slate-900">
              So'nggi mijoz arizalari
            </h2>
            <Link
              to="/admin/requests"
              className="text-xs font-semibold text-sky-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Boshqarish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentRequests.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              Arizalar topilmadi.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                    <th className="py-2.5 pr-3">ID</th>
                    <th className="py-2.5 px-3">Mijoz</th>
                    <th className="py-2.5 px-3">Avtomobil</th>
                    <th className="py-2.5 px-3">Sana</th>
                    <th className="py-2.5 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {recentRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50/80">
                      <td className="py-3 pr-3 font-mono-num font-semibold text-slate-800">
                        {req.id}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-medium text-slate-900">
                          {req.customerName}
                        </p>
                        <p className="text-slate-500 font-mono-num">{req.phone}</p>
                      </td>
                      <td className="py-3 px-3 text-slate-800 font-medium">
                        {req.carName}
                      </td>
                      <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                        {formatDate(req.createdAt)}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <span
                          className={`inline-block font-semibold ${
                            req.status === 'Approved'
                              ? 'text-emerald-700'
                              : req.status === 'Rejected'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
