import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
export const dynamic = 'force-dynamic';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const expenseId = parseInt(id, 10);

    try {
        const body = await request.json();
        const { action, step } = body; // action: 'approve' | 'reject', step: number (1, 2, 3)

        if (!step) {
            return NextResponse.json({ error: 'Step is required' }, { status: 400 });
        }

        // Get current approvals
        const expense = await prisma.expense.findUnique({
            where: { id: expenseId },
            include: { approvals: { orderBy: { step: 'asc' } } }
        });

        if (!expense) return NextResponse.json({ error: 'Expense not found' }, { status: 404 });

        const currentApproval = expense.approvals.find(a => a.step === step);
        if (!currentApproval) return NextResponse.json({ error: 'Invalid step' }, { status: 400 });

        // Logic check: previous step must be approved
        if (step > 1) {
            const prevApproval = expense.approvals.find(a => a.step === step - 1);
            if (prevApproval?.status !== 'APPROVED') {
                return NextResponse.json({ error: '이전 단계 결재가 완료되지 않았습니다.' }, { status: 400 });
            }
        }

        let newStatus = 'PENDING';
        let expenseStatus = expense.status;

        if (action === 'approve') {
            newStatus = 'APPROVED';
            // If final step approved, mark expense as APPROVED
            if (step === 3) expenseStatus = 'APPROVED';
            else expenseStatus = 'IN_PROGRESS'; // Mark as in progress if intermediate step approved
        } else if (action === 'reject') {
            newStatus = 'REJECTED';
            expenseStatus = 'REJECTED'; // Create expense rejected if any step rejects
        } else {
            return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
        }

        // Update Approval
        await prisma.approval.update({
            where: { id: currentApproval.id },
            data: {
                status: newStatus,
                actedAt: new Date() // Record timestamp!
            }
        });

        // Update Expense Status
        const updatedExpense = await prisma.expense.update({
            where: { id: expenseId },
            data: { status: expenseStatus },
            include: { approvals: { orderBy: { step: 'asc' } } }
        });

        return NextResponse.json(updatedExpense);

    } catch (error) {
        console.error('Error updating approval:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
