import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
export const dynamic = 'force-dynamic';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// POST: Create a new expense with file uploads
export async function POST(request: Request) {
    try {
        let dateStr, payee, amountStr, description, files: File[] = [];

        const contentType = request.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            const body = await request.json();
            dateStr = body.date;
            payee = body.payee;
            amountStr = body.amount;
            description = body.description;
        } else {
            const formData = await request.formData();
            dateStr = formData.get('date') as string;
            payee = formData.get('payee') as string;
            amountStr = formData.get('amount') as string;
            description = formData.get('description') as string;
            files = formData.getAll('attachments') as File[];
        }

        if (!dateStr || !payee || !amountStr) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        // Process files first to prepare attachment data
        const attachmentData = await Promise.all(files.map(async (file) => {
            if (file.size === 0) return undefined;
            const buffer = Buffer.from(await file.arrayBuffer());
            const ext = path.extname(file.name);
            const filename = `${uuidv4()}${ext}`;
            const filepath = path.join(uploadDir, filename);
            fs.writeFileSync(filepath, buffer);

            return {
                url: `/uploads/${filename}`,
                name: file.name,
                type: file.type
            };
        })).then(results => results.filter((r): r is { url: string, name: string, type: string } => r !== undefined));


        // Create Expense along with Attachments and Approvals
        const newExpense = await prisma.expense.create({
            data: {
                date: new Date(dateStr),
                payee,
                amount: parseInt(amountStr, 10),
                description,
                attachments: {
                    create: attachmentData
                },
                // Create 3 approval steps automatically
                approvals: {
                    create: [
                        { step: 1, role: '상무', status: 'PENDING' },
                        { step: 2, role: '전무', status: 'PENDING' },
                        { step: 3, role: '사장', status: 'PENDING' }
                    ]
                }
            },
            include: {
                attachments: true,
                approvals: true
            }
        });

        return NextResponse.json(newExpense, { status: 201 });
    } catch (error) {
        console.error('Error creating expense:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// GET: List expenses with search
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const keyword = searchParams.get('keyword');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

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

    try {
        const expenses = await prisma.expense.findMany({
            where,
            orderBy: { date: 'desc' },
            include: {
                attachments: true,
                approvals: { // Include approvals to show progress on dashboard if needed
                    orderBy: { step: 'asc' }
                }
            }
        });
        return NextResponse.json(expenses);
    } catch (error) {
        console.error('Error fetching expenses:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
