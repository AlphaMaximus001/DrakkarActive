import fs from 'fs'
import path from 'path'

const STOCK_FILE = path.join(process.cwd(), 'stock.json')

export function getStock(): Record<string, boolean> {
    try {
        if (fs.existsSync(STOCK_FILE)) {
            return JSON.parse(fs.readFileSync(STOCK_FILE, 'utf-8'))
        }
    } catch (e) {
        console.error("Failed to read stock file", e)
    }
    return {}
}
