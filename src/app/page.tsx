import prisma from '@/lib/prisma';
export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { format } from 'date-fns';
import {
  Plus, Search, Calendar, Filter,
  TrendingUp, Wallet, CheckCircle2, Clock, AlertCircle, MoreHorizontal
} from 'lucide-react';
import SearchToolbar from '@/components/SearchToolbar';

// Currency Helper
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(amount);
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string; from?: string; to?: string }>;
}) {
  const { keyword, from, to } = await searchParams;

  // Build query
  const where: any = {};
  if (keyword) {
    where.OR = [
      { payee: { contains: keyword } },
      { description: { contains: keyword } }
    ];
  }
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to);
  }

  // Fetch data
  const expenses = await prisma.expense.findMany({
    where,
    orderBy: { date: 'desc' },
    include: { approvals: { orderBy: { step: 'asc' } } }
  });

  // Calculate Stats
  const totalCount = expenses.length;
  const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
  const approvedCount = expenses.filter(e => e.status === 'APPROVED').length;
  const pendingCount = expenses.filter(e => e.status !== 'APPROVED' && e.status !== 'REJECTED').length;

  return (
    <div className="w-full mx-auto space-y-8 animate-fade-in">
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">대시보드</h1>
          <p className="text-slate-500 mt-1">
            전체 지출 현황과 결의서 진행 상태를 한눈에 확인하세요.
          </p>
        </div>
        <Link
          href="/create"
          className="flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 active:scale-95"
        >
          <Plus size={20} />
          <span>새 지출결의서 작성</span>
        </Link>
      </div>

      {/* 2. Stats Grid - Compact & Visual */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Total Spending */}
        <div className="premium-card p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet size={80} color="#0f172a" />
          </div>
          <div>
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">총 지출액</span>
            <div className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
              {formatCurrency(totalAmount)}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 font-medium bg-emerald-50 w-fit px-3 py-1 rounded-full">
            <TrendingUp size={16} />
            <span>전월 대비 +12%</span>
          </div>
        </div>

        {/* Card 2: Status Breakdown */}
        <div className="premium-card p-6 flex flex-col justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">결재 현황</span>
            <div className="mt-4 flex items-end gap-3">
              <div>
                <div className="text-3xl font-bold text-emerald-600 font-outfit">{approvedCount}</div>
                <div className="text-xs font-medium text-slate-400 mt-1">승인 완료</div>
              </div>
              <div className="h-8 w-px bg-slate-200 mb-1"></div>
              <div>
                <div className="text-3xl font-bold text-amber-500 font-outfit">{pendingCount}</div>
                <div className="text-xs font-medium text-slate-400 mt-1">결재 진행중</div>
              </div>
            </div>
          </div>
          <div className="mt-4 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full"
              style={{ width: `${totalCount > 0 ? (approvedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Card 3: Quick Filter / Date */}
        <div className="premium-card p-6 flex flex-col justify-center items-center text-center bg-gradient-to-br from-indigo-500 to-violet-600 text-white border-none shadow-indigo-500/25">
          <Calendar size={32} className="mb-3 opacity-90" />
          <h3 className="text-lg font-bold">이번 달 리포트</h3>
          <p className="text-indigo-100 text-sm mt-1 mb-4">
            {format(new Date(), 'yyyy년 MM월')} 지출 내역을 확인해보세요.
          </p>
          <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold backdrop-blur-sm transition-colors">
            월간 리포트 다운로드
          </button>
        </div>
      </div>

      {/* 3. Main Content: Search Toolbar & Table */}
      <div className="premium-card flex flex-col">
        {/* Toolbar */}
        <div className="border-b border-slate-100 p-5 bg-slate-50/50 rounded-t-2xl">
          <div className="md:w-full">
            <SearchToolbar />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th style={{ width: '5%' }}>No.</th>
                <th style={{ width: '12%' }}>날짜</th>
                <th style={{ width: '20%' }}>거래처</th>
                <th style={{ width: '30%' }}>적요</th>
                <th style={{ width: '15%', textAlign: 'right' }}>금액</th>
                <th style={{ width: '13%', textAlign: 'center' }}>상태</th>
                <th style={{ width: '5%' }}></th>
              </tr>
            </thead>
            <tbody>
              {expenses.length > 0 ? (
                expenses.map((expense, index) => {
                  const statusStyle = expense.status === 'APPROVED'
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                    : expense.status === 'REJECTED'
                      ? 'bg-red-100 text-red-700 border-red-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200';

                  const statusLabel = expense.status === 'APPROVED' ? '승인완료'
                    : expense.status === 'REJECTED' ? '반려됨'
                      : '결재중';

                  return (
                    <tr key={expense.id} className="group cursor-pointer hover:bg-slate-50">
                      <td className="text-slate-400 font-mono text-sm">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full">
                          #{expense.id}
                        </Link>
                      </td>
                      <td className="text-slate-600 font-medium">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full">
                          {format(expense.date, 'yyyy.MM.dd')}
                        </Link>
                      </td>
                      <td className="font-bold text-slate-800 text-lg">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full">
                          {expense.payee}
                        </Link>
                      </td>
                      <td className="text-slate-500">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full truncate max-w-[200px]">
                          {expense.description || '-'}
                        </Link>
                      </td>
                      <td className="text-right font-outfit font-bold text-slate-900 text-lg">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full">
                          {formatCurrency(expense.amount)}
                        </Link>
                      </td>
                      <td className="text-center">
                        <Link href={`/expense/${expense.id}`} className="block w-full h-full">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${statusStyle}`}>
                            {statusLabel}
                          </span>
                        </Link>
                      </td>
                      <td className="text-center text-slate-300 md:group-hover:text-indigo-500 transition-colors">
                        <Link href={`/expense/${expense.id}`} className="flex justify-center">
                          <MoreHorizontal size={20} />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-slate-100 p-4 rounded-full">
                        <Search size={24} className="text-slate-300" />
                      </div>
                      <p>조회된 지출 내역이 없습니다.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination (Visual Only for now) */}
        <div className="border-t border-slate-100 p-4 flex justify-between items-center text-sm text-slate-500">
          <div>
            총 <span className="font-bold text-slate-900">{totalCount}</span>건의 내역
          </div>
        </div>
      </div>
    </div>
  );
}
