'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, X, Loader2 } from 'lucide-react';

export default function ApprovalButton({ id, step, role }: { id: number, step: number, role: string }) {
    const router = useRouter();
    const [loading, setLoading] = useState<'approve' | 'reject' | null>(null);

    const handleAction = async (action: 'approve' | 'reject') => {
        const message = action === 'approve'
            ? `${role} 님, 승인하시겠습니까?`
            : `${role} 님, 반려하시겠습니까?\n반려 시 전체 결재가 취소됩니다.`;

        if (!confirm(message)) return;

        setLoading(action);
        try {
            const res = await fetch(`/api/expenses/${id}/approve`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action, step }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed');
            }

            router.refresh();
        } catch (error: any) {
            console.error(error);
            alert(error.message || '처리 중 오류가 발생했습니다.');
        } finally {
            setLoading(null);
        }
    };

    return (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
                onClick={() => handleAction('approve')}
                disabled={!!loading}
                className="btn"
                style={{
                    flex: 1,
                    background: '#059669',
                    color: 'white',
                    padding: '0.5rem',
                    fontSize: '0.8125rem',
                    borderRadius: '0.5rem',
                    boxShadow: '0 2px 4px rgba(5, 150, 105, 0.2)'
                }}
            >
                {loading === 'approve' ? <Loader2 className="animate-spin" size={14} /> : <><Check size={14} /> 승인</>}
            </button>
            <button
                onClick={() => handleAction('reject')}
                disabled={!!loading}
                className="btn"
                style={{
                    flex: 1,
                    background: '#ffffff',
                    color: '#dc2626',
                    border: '1px solid #fecaca',
                    padding: '0.5rem',
                    fontSize: '0.8125rem',
                    borderRadius: '0.5rem'
                }}
            >
                {loading === 'reject' ? <Loader2 className="animate-spin" size={14} /> : <><X size={14} /> 반려</>}
            </button>
        </div>
    );
}
