import { NextResponse } from 'next/server'
import { getConfig, isOpen } from '../../../lib/db'
export const dynamic='force-dynamic'
export async function GET(){const c=await getConfig();return NextResponse.json({open:await isOpen(c),message:c.message,note:c.note,fields:c.fields})}
