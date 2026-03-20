import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'
import { getStock } from '@/lib/stock-store'

const STOCK_FILE = path.join(process.cwd(), 'stock.json')

export async function GET() {
    return NextResponse.json(getStock())
}

export async function POST(req: Request) {
    try {
        const { id, inStock } = await req.json()
        const stock = getStock()
        stock[id] = inStock
        fs.writeFileSync(STOCK_FILE, JSON.stringify(stock, null, 2))
        return NextResponse.json({ success: true, stock })
    } catch (e) {
        return NextResponse.json({ error: "Failed to update stock" }, { status: 500 })
    }
}
