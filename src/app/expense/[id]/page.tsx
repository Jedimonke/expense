import prisma from '@/lib/prisma';
export const dynamic = 'force-dynamic';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import EditExpensePage from '@/app/expense/[id]/edit/page';
import ApprovalButton from '@/components/ApprovalButton'; // We will update this to handle steps
import DeleteButton from '@/components/DeleteButton';
import Link from 'next/link';
import { ArrowLeft, FileText, Calendar, Wallet, Shield, Pencil, CheckCircle, XCircle, Clock } from 'lucide-react';

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(amount);
};

export default async function ExpenseDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const expenseId = parseInt(id, 10);

    if (isNaN(expenseId)) return notFound();

    const expense = await prisma.expense.findUnique({
        where: { id: expenseId },
        include: {
            attachments: true,
            approvals: { orderBy: { step: 'asc' } }
        },
    });

    if (!expense) return notFound();

    // Determine overall status label/color
    let statusConfig = { bg: '#fffbeb', text: '#d97706', border: '#fde68a', barColor: '#d97706', label: '미결재' };
    if (expense.status === 'APPROVED') {
        statusConfig = { bg: '#f0fdf4', text: '#059669', border: '#bbf7d0', barColor: '#059669', label: '승인완료' };
    } else if (expense.status === 'REJECTED') {
        statusConfig = { bg: '#fef2f2', text: '#dc2626', border: '#fecaca', barColor: '#dc2626', label: '반려됨' };
    } else if (expense.status === 'IN_PROGRESS') {
        statusConfig = { bg: '#eff6ff', text: '#2563eb', border: '#bfdbfe', barColor: '#2563eb', label: '결재 진행중' };
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: '60rem', margin: '0 auto' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.9375rem', fontWeight: 500 }}>
                <ArrowLeft size={18} style={{ marginRight: '0.375rem' }} /> 목록으로 돌아가기
            </Link>

            <div className="glass-card" style={{ overflow: 'hidden' }}>
                <div style={{ height: '5px', background: statusConfig.barColor }} />

                <div style={{ padding: '2.5rem' }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid #e5e7eb' }}>
                        <div>
                            <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#111827', marginBottom: '0.75rem' }}>{expense.payee}</h1>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', color: '#4b5563', fontSize: '1.0625rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}><Calendar size={19} color="#6b7280" /> {format(expense.date, 'yyyy년 MM월 dd일')}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Wallet size={19} color="#6b7280" /> 지출결의서 #{expense.id}</span>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ display: 'inline-block', padding: '0.3rem 1rem', borderRadius: '9999px', fontSize: '0.9375rem', fontWeight: 600, marginBottom: '0.625rem', background: statusConfig.bg, color: statusConfig.text, border: `1px solid ${statusConfig.border}` }}>
                                {statusConfig.label}
                            </span>
                            <div style={{ fontSize: '2.25rem', fontWeight: 700, color: '#111827', fontVariantNumeric: 'tabular-nums' }}>{formatCurrency(expense.amount)}</div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem' }}>
                        {/* Left Column */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {/* Description */}
                            <div>
                                <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>적요 (상세내용)</h3>
                                <div style={{ background: '#f9fafb', padding: '1.5rem', borderRadius: '0.75rem', color: '#374151', minHeight: '120px', whiteSpace: 'pre-wrap', border: '1px solid #f3f4f6', fontSize: '1rem', lineHeight: 1.8 }}>
                                    {expense.description || "내용 없음"}
                                </div>
                            </div>

                            {/* Attachments */}
                            <div>
                                <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>첨부파일 ({expense.attachments.length})</h3>
                                {expense.attachments.length > 0 ? (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                                        {expense.attachments.map((file: any) => (
                                            <a key={file.id} href={file.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', padding: '1rem', background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.75rem', textDecoration: 'none', transition: 'all 0.2s', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                                                <div style={{ background: '#eef2ff', color: '#4f46e5', padding: '0.75rem', borderRadius: '0.5rem', marginRight: '0.75rem', display: 'flex' }}><FileText size={20} /></div>
                                                <div style={{ overflow: 'hidden' }}>
                                                    <div style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
                                                    <div style={{ fontSize: '0.8125rem', color: '#6b7280' }}>클릭하여 보기</div>
                                                </div>
                                            </a>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '0.75rem', border: '1px dashed #e5e7eb', textAlign: 'center', color: '#9ca3af' }}>첨부파일 없음</div>
                                )}
                            </div>
                        </div>

                        {/* Right Column (Sidebar) */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {/* Approval Timeline */}
                            <div style={{ background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                                <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#111827', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Shield size={18} color="#4f46e5" /> 결재 라인
                                </h3>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                                    {expense.approvals.map((approval: any, index: number) => {
                                        const isLast = index === expense.approvals.length - 1;
                                        // Status styles
                                        let stepIcon = <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#d1d5db' }} />;
                                        let stepColor = '#6b7280';
                                        let bgColor = '#f3f4f6';

                                        if (approval.status === 'APPROVED') {
                                            stepIcon = <CheckCircle size={20} color="#059669" fill="#d1fae5" />;
                                            stepColor = '#059669';
                                            bgColor = '#f0fdf4';
                                        } else if (approval.status === 'REJECTED') {
                                            stepIcon = <XCircle size={20} color="#dc2626" fill="#fee2e2" />;
                                            stepColor = '#dc2626';
                                            bgColor = '#fef2f2';
                                        } else if (approval.status === 'PENDING') {
                                            // Check if it's the current active step
                                            const isActive = (approval.step === 1) || (expense.approvals[index - 1]?.status === 'APPROVED');
                                            if (isActive && expense.status !== 'REJECTED') {
                                                stepIcon = <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '3px solid #3b82f6', background: 'white' }} />;
                                                stepColor = '#2563eb';
                                                bgColor = '#eff6ff';
                                            }
                                        }

                                        return (
                                            <div key={approval.id} style={{ display: 'flex', gap: '1rem', position: 'relative', paddingBottom: isLast ? 0 : '1.5rem' }}>
                                                {/* Timeline Line */}
                                                {!isLast && <div style={{ position: 'absolute', left: '10px', top: '24px', bottom: '0', width: '2px', background: '#e5e7eb' }} />}

                                                <div style={{ paddingTop: '2px', zIndex: 1 }}>{stepIcon}</div>
                                                <div style={{ flex: 1 }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                                        <span style={{ fontWeight: 600, color: '#111827', fontSize: '0.9375rem' }}>{approval.role}</span>
                                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: stepColor, background: bgColor, padding: '0.125rem 0.5rem', borderRadius: '999px' }}>
                                                            {approval.status === 'APPROVED' ? '승인' : approval.status === 'REJECTED' ? '반려' : '대기'}
                                                        </span>
                                                    </div>
                                                    {approval.actedAt && (
                                                        <div style={{ fontSize: '0.8125rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.25rem' }}>
                                                            <Clock size={12} /> {format(new Date(approval.actedAt), 'MM.dd HH:mm')}
                                                        </div>
                                                    )}

                                                    {/* Approval Button for this specific step */}
                                                    {/* Only show button if status is PENDING and it's the active step */}
                                                    {approval.status === 'PENDING' && expense.status !== 'REJECTED' && (approval.step === 1 || expense.approvals[index - 1]?.status === 'APPROVED') && (
                                                        <div style={{ marginTop: '0.75rem' }}>
                                                            <ApprovalButton id={expense.id} step={approval.step} role={approval.role} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Management Actions */}
                            <div style={{ padding: '1.5rem', background: '#f9fafb', borderRadius: '1rem', border: '1px solid #e5e7eb' }}>
                                <h3 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>관리</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <Link href={`/expense/${expense.id}/edit`} className="btn" style={{ width: '100%', background: 'white', color: '#0369a1', border: '1px solid #bae6fd', display: 'flex', justifyContent: 'center', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                                        <Pencil size={16} /> 수정하기
                                    </Link>
                                    <DeleteButton id={expense.id} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
