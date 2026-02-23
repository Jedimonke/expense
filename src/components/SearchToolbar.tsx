'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Search, Calendar, Filter, X } from 'lucide-react';
import { useState } from 'react';

export default function SearchToolbar() {
    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const [term, setTerm] = useState(searchParams.get('keyword') || '');

    const handleSearch = (newTerm: string) => {
        setTerm(newTerm);
        const params = new URLSearchParams(searchParams);
        if (newTerm) params.set('keyword', newTerm);
        else params.delete('keyword');
        replace(`/?${params.toString()}`);
    };

    const handleDateChange = (type: 'from' | 'to', value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) params.set(type, value);
        else params.delete(type);
        replace(`/?${params.toString()}`);
    };

    return (
        <div className="flex flex-col md:flex-row items-center gap-4 w-full">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                    type="text"
                    placeholder="거래처, 적요 검색..."
                    className="premium-input w-full h-11"
                    style={{ paddingLeft: '2.5rem' }}
                    value={term}
                    onChange={(e) => handleSearch(e.target.value)}
                />
                {term && (
                    <button
                        onClick={() => handleSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Date Filters - Input Group Style to prevent overlap */}
            <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all bg-white relative flex-1 md:w-48">
                    <div className="bg-slate-50 px-3 py-3 border-r border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap min-w-[3.5rem] text-center">
                        From
                    </div>
                    <input
                        type="date"
                        className="flex-1 border-none bg-transparent py-2 px-3 text-sm text-slate-700 focus:outline-none min-w-0"
                        onChange={(e) => handleDateChange('from', e.target.value)}
                        defaultValue={searchParams.get('from')?.toString()}
                    />
                </div>

                <span className="text-slate-300 font-medium">~</span>

                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all bg-white relative flex-1 md:w-48">
                    <div className="bg-slate-50 px-3 py-3 border-r border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap min-w-[3.5rem] text-center">
                        To
                    </div>
                    <input
                        type="date"
                        className="flex-1 border-none bg-transparent py-2 px-3 text-sm text-slate-700 focus:outline-none min-w-0"
                        onChange={(e) => handleDateChange('to', e.target.value)}
                        defaultValue={searchParams.get('to')?.toString()}
                    />
                </div>

                <button className="h-11 w-11 flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-colors ml-2 shadow-sm shrink-0" title="상세 필터">
                    <Filter size={18} />
                </button>
            </div>
        </div>
    );
}
