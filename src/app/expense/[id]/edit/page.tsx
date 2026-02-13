'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditExpensePage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [expense, setExpense] = useState<any>(null);
    const [expenseId, setExpenseId] = useState<string>('');

    useEffect(() => {
        params.then(({ id }) => {
            setExpenseId(id);
            fetch(`/api/expenses/${id}`)
                .then(res => res.json())
                .then(data => {
                    setExpense(data);
                    setFetching(false);
                })
                .catch(() => {
                    alert('데이터를 불러올 수 없습니다.');
                    setFetching(false);
                });
        });
    }, [params]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        const body = {
            date: formData.get('date'),
            payee: formData.get('payee'),
            amount: formData.get('amount'),
            description: formData.get('description'),
        };

        try {
            const res = await fetch(`/api/expenses/${expenseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (!res.ok) throw new Error('Failed');

            router.push(`/expense/${expenseId}`);
            router.refresh();
        } catch (error) {
            alert('오류가 발생했습니다. 다시 시도해주세요.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const labelStyle = {
        display: 'block' as const,
        fontSize: '0.875rem',
        fontWeight: 600 as const,
        color: '#374151',
        marginBottom: '0.5rem',
    };

    if (fetching) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
                <Loader2 className="animate-spin" size={32} style={{ color: '#9ca3af' }} />
            </div>
        );
    }

    if (!expense) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                지출 내역을 찾을 수 없습니다.
            </div>
        );
    }

    const dateValue = expense.date ? new Date(expense.date).toISOString().split('T')[0] : '';

    return (
        <div style={{ maxWidth: '44rem', margin: '0 auto' }}>
            <Link href={`/expense/${expenseId}`} style={{
                display: 'inline-flex',
                alignItems: 'center',
                color: '#6b7280',
                marginBottom: '1.5rem',
                fontSize: '0.9375rem',
                fontWeight: 500,
            }}>
                <ArrowLeft size={18} style={{ marginRight: '0.375rem' }} /> 상세내역으로 돌아가기
            </Link>

            <form onSubmit={handleSubmit} className="glass-card animate-fade-in" style={{ padding: '2.5rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#111827', marginBottom: '0.375rem' }}>
                    지출결의서 수정
                </h2>
                <p style={{ fontSize: '0.9375rem', color: '#6b7280', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
                    지출결의서 #{expenseId} 수정
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={labelStyle}>날짜</label>
                            <input required type="date" name="date" className="input" defaultValue={dateValue} />
                        </div>
                        <div>
                            <label style={labelStyle}>금액</label>
                            <div style={{ position: 'relative' }}>
                                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', fontWeight: 600 }}>₩</span>
                                <input required type="number" name="amount" className="input" style={{ paddingLeft: '2rem' }} defaultValue={expense.amount} min="0" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label style={labelStyle}>거래처 (상호명)</label>
                        <input required type="text" name="payee" className="input" defaultValue={expense.payee} />
                    </div>

                    <div>
                        <label style={labelStyle}>적요 (내용)</label>
                        <textarea name="description" rows={4} className="input" style={{ resize: 'none' }} defaultValue={expense.description || ''}></textarea>
                    </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1.5rem', borderTop: '1px solid #e5e7eb' }}>
                    <button type="button" onClick={() => router.back()} className="btn btn-outline">취소</button>
                    <button type="submit" disabled={loading} className="btn btn-primary" style={{ minWidth: '130px' }}>
                        {loading ? <Loader2 className="animate-spin" size={20} /> : '수정 완료'}
                    </button>
                </div>
            </form>
        </div>
    );
}
