'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Loader2 } from 'lucide-react';

export default function DeleteButton({ id }: { id: number }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!confirm('정말 이 지출결의서를 삭제하시겠습니까?\n삭제된 데이터는 복구할 수 없습니다.')) return;

        setLoading(true);
        try {
            const res = await fetch(`/api/expenses/${id}`, {
                method: 'DELETE',
            });
            if (!res.ok) throw new Error('Failed');
            router.push('/');
            router.refresh();
        } catch (error) {
            console.error(error);
            alert('삭제 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={loading}
            className="btn"
            style={{
                width: '100%',
                background: '#fef2f2',
                color: '#dc2626',
                border: '1px solid #fecaca',
                marginTop: '0.5rem',
            }}
        >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <><Trash2 size={18} /> 삭제</>}
        </button>
    );
}
