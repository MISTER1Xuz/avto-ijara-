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
    const maxCount = Math.max(
      1,
      ...CAR_CATEGORIES.map(
        (cat) => cars.filter((c) => c.category === cat).length
      )
    );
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
      accent: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Total Users',
      sub: "Ro'yxatdan o'tganlar",
      value: metrics.totalUsers,
      icon: Users,
      accent: 'text-zinc-900 bg-zinc-100',
    },
    {
      label: 'Total Requests',
      sub: 'Barcha arizalar',
      value: metrics.totalRequests,
      icon: ClipboardList,
      accent: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Pending Requests',
      sub: 'Kutilayotgan arizalar',
      value: metrics.pendingRequests,
      icon: Clock,
      accent: 'text-amber-700 bg-amber-50',
    },
    {
      label: 'Approved Requests',
      sub: 'Tasdiqlangan arizalar',
      value: metrics.approvedRequests,
      icon: CheckCircle2,
      accent: 'text-emerald-700 bg-emerald-50',
    },
    {
      label: 'Total Revenue',
      sub: 'Tasdiqlangan tushum',
      value: formatCurrency(metrics.totalRevenue),
      icon: DollarSign,
      accent: 'text-emerald-700 bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-zinc-950">
            Admin Boshqaruv Markazi
          </h1>
          <p className="text-sm text-zinc-500">
            Gentelella v4 uslubida real vaqtli ko'rsatkichlar (localStorage).
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/add-car"
            className="px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
          >
            + Yangi avtomobil
          </Link>
          <Link
            to="/admin/requests"
            className="px-4 py-2 rounded-full border border-zinc-300 bg-white text-zinc-800 text-xs font-semibold hover:border-zinc-900 transition-colors"
          >
            Arizalar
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
              className="bg-white rounded-2xl border border-zinc-200 p-5 flex items-start justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold text-zinc-500">
                  {card.label}
                </p>
                <p className="mt-2 font-mono-num text-2xl font-bold text-zinc-950">
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{card.sub}</p>
              </div>
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Visual + Recent Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vertical Column Bar Chart by Category */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <h2 className="font-display text-base font-bold text-zinc-950">
              Kategoriyalar bo'yicha avtopark
            </h2>
            <Link
              to="/admin/cars"
              className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Jadval</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-4 px-2 border-b border-zinc-100">
            {categoryBreakdown.map((item) => (
              <div
                key={item.category}
                className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
              >
                <span className="font-mono-num text-xs font-bold text-zinc-800">
                  {item.count}
                </span>
                <div className="w-full max-w-[36px] bg-zinc-100 rounded-t-lg h-28 flex items-end overflow-hidden">
                  <div
                    style={{ height: `${Math.max(10, item.percent)}%` }}
                    className="w-full bg-blue-600 rounded-t-lg transition-all duration-300"
                  />
                </div>
                <span className="text-[11px] font-medium text-zinc-500 truncate max-w-full pb-2">
                  {item.category}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/70">
              <p className="font-mono-num text-lg font-bold text-amber-800">
                {metrics.pendingRequests}
              </p>
              <p className="text-[11px] font-medium text-amber-700">Pending</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200/70">
              <p className="font-mono-num text-lg font-bold text-emerald-800">
                {metrics.approvedRequests}
              </p>
              <p className="text-[11px] font-medium text-emerald-700">Approved</p>
            </div>
            <div className="p-3 rounded-xl bg-rose-50/80 border border-rose-200/70">
              <p className="font-mono-num text-lg font-bold text-rose-800">
                {metrics.rejectedRequests}
              </p>
              <p className="text-[11px] font-medium text-rose-700">Rejected</p>
            </div>
          </div>
        </div>

        {/* Recent Requests Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <h2 className="font-display text-base font-bold text-zinc-950">
              So'nggi mijoz arizalari
            </h2>
            <Link
              to="/admin/requests"
              className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
            >
              <span>Barchasi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentRequests.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-500">
              Arizalar topilmadi.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200 text-[11px] font-semibold text-zinc-500">
                    <th className="py-2.5 pr-3">ID</th>
                    <th className="py-2.5 px-3">Mijoz</th>
                    <th className="py-2.5 px-3">Avtomobil</th>
                    <th className="py-2.5 px-3">Sana</th>
                    <th className="py-2.5 pl-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-xs">
                  {recentRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-zinc-50">
                      <td className="py-3 pr-3 font-mono-num font-bold text-zinc-900">
                        {req.id}
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-semibold text-zinc-900">
                          {req.customerName}
                        </p>
                        <p className="text-zinc-500 font-mono-num">{req.phone}</p>
                      </td>
                      <td className="py-3 px-3 text-zinc-800 font-medium">
                        {req.carName}
                      </td>
                      <td className="py-3 px-3 text-zinc-500 whitespace-nowrap">
                        {formatDate(req.createdAt)}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <span
                          className={`font-bold ${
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
