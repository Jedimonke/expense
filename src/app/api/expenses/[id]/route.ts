import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
export const dynamic = 'force-dynamic';

// GET: 단건 조회
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const expenseId = parseInt(id, 10);

    try {
        const expense = await prisma.expense.findUnique({
            where: { id: expenseId },
            include: { attachments: true },
        });
        if (!expense) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }
        return NextResponse.json(expense);
    } catch (error) {
        console.error('Error fetching expense:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// PUT: 수정
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const expenseId = parseInt(id, 10);

    try {
        const body = await request.json();
        const { date, payee, amount, description } = body;

        const updateData: any = {};
        if (date) updateData.date = new Date(date);
        if (payee !== undefined) updateData.payee = payee;
        if (amount !== undefined) updateData.amount = parseInt(amount, 10);
        if (description !== undefined) updateData.description = description;

        const updatedExpense = await prisma.expense.update({
            where: { id: expenseId },
            data: updateData,
            include: { attachments: true },
        });

        return NextResponse.json(updatedExpense);
    } catch (error) {
        console.error('Error updating expense:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// DELETE: 삭제
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const expenseId = parseInt(id, 10);

    try {
        await prisma.expense.delete({
            where: { id: expenseId },
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting expense:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
