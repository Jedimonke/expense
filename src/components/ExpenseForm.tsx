'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, Loader2, Calendar, DollarSign, Building2, FileText, Paperclip, ArrowLeft, Check } from 'lucide-react';

export default function ExpenseForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const form = e.currentTarget;
        const formData = new FormData(form);
        files.forEach(file => formData.append('attachments', file));

        try {
            const res = await fetch('/api/expenses', { method: 'POST', body: formData });
            if (!res.ok) throw new Error('Failed');
            router.push('/');
            router.refresh();
        } catch (error) {
            alert('오류가 발생했습니다. 다시 시도해주세요.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) setFiles([...files, ...Array.from(e.target.files)]);
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFiles([...files, ...Array.from(e.dataTransfer.files)]);
        }
    };

    const removeFile = (index: number) => setFiles(files.filter((_, i) => i !== index));

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <form onSubmit={handleSubmit} className="w-full mx-auto animate-fade-in pb-12">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">지출결의서 작성</h2>
                    <p className="text-lg text-slate-500 mt-2">새로운 지출 내역을 상세하게 기록해주세요.</p>
                </div>
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-base font-medium"
                >
                    <ArrowLeft size={20} />
                    돌아가기
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Form Area */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Basic Info Card */}
                    <div className="premium-card p-10">
                        <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3 border-b border-slate-100 pb-5">
                            <span className="w-1.5 h-7 bg-indigo-500 rounded-full"></span>
                            기본 정보
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-base font-bold text-slate-700 flex items-center gap-2">
                                    <Calendar size={18} className="text-indigo-500" />
                                    지출 일자
                                </label>
                                <input
                                    required
                                    type="date"
                                    name="date"
                                    className="premium-input w-full h-14 text-lg px-4"
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-base font-bold text-slate-700 flex items-center gap-2">
                                    <DollarSign size={18} className="text-indigo-500" />
                                    금액
                                </label>
                                <div className="relative">
                                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">₩</span>
                                    <input
                                        required
                                        type="number"
                                        name="amount"
                                        className="premium-input w-full pl-12 h-14 font-outfit font-bold text-2xl"
                                        placeholder="0"
                                        min="0"
                                    />
                                </div>
                            </div>

                            <div className="col-span-1 md:col-span-2 space-y-3">
                                <label className="text-base font-bold text-slate-700 flex items-center gap-2">
                                    <Building2 size={18} className="text-indigo-500" />
                                    거래처 (상호명)
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="payee"
                                    className="premium-input w-full h-14 text-lg px-4"
                                    placeholder="예: 강선중공업, 세진운수"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Details Card */}
                    <div className="premium-card p-10">
                        <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3 border-b border-slate-100 pb-5">
                            <span className="w-1.5 h-7 bg-indigo-500 rounded-full"></span>
                            상세 내용
                        </h3>
                        <div className="space-y-3">
                            <label className="text-base font-bold text-slate-700 flex items-center gap-2">
                                <FileText size={18} className="text-indigo-500" />
                                적요
                            </label>
                            <textarea
                                name="description"
                                rows={8}
                                className="premium-input w-full resize-y min-h-[200px] leading-loose text-lg p-5"
                                placeholder="지출에 대한 상세한 내용을 입력해주세요.&#13;&#10;(예: 프로젝트명, 지출 목적, 참석자 등)"
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Sidebar: Attachments & Actions */}
                <div className="space-y-8">
                    {/* File Upload Card */}
                    <div className="premium-card p-8">
                        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Paperclip size={20} className="text-slate-400" />
                            증빙 서류
                        </h3>

                        <div
                            className={`
                                border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-all cursor-pointer
                                ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-slate-50/50 hover:border-indigo-400 hover:bg-slate-50'}
                            `}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={triggerFileInput}
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                accept="image/*,application/pdf"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                                <Upload className="text-indigo-500" size={28} />
                            </div>
                            <p className="text-base font-bold text-slate-700">클릭하거나 파일을 드래그</p>
                            <p className="text-sm text-slate-400 mt-2">JPG, PNG, PDF (최대 10MB)</p>
                        </div>

                        {files.length > 0 && (
                            <div className="mt-6 space-y-3">
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">첨부된 파일 ({files.length})</p>
                                <ul className="space-y-2">
                                    {files.map((file, i) => (
                                        <li key={i} className="flex items-center justify-between bg-white border border-slate-100 p-3 rounded-lg text-sm shadow-sm group">
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <div className="w-9 h-9 bg-slate-100 rounded flex items-center justify-center shrink-0 text-xs font-bold text-slate-500">
                                                    {file.name.split('.').pop()?.toUpperCase()}
                                                </div>
                                                <span className="truncate text-slate-700 font-medium text-base">{file.name}</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                                                className="text-slate-300 hover:text-red-500 transition-colors p-1"
                                            >
                                                <X size={18} />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="premium-card p-8 bg-slate-900 text-white">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-bold text-xl transition-all shadow-lg shadow-indigo-600/30 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mb-4"
                        >
                            {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                <>
                                    <Check size={24} />
                                    결재 요청하기
                                </>
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="w-full py-3.5 rounded-xl font-medium text-slate-400 hover:text-white hover:bg-white/10 transition-colors text-lg"
                        >
                            취소
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}
