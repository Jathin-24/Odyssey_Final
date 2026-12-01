import { NextResponse } from 'next/server'
import { getConfig, setConfig, list, isAdmin } from '../../../lib/db'
export const dynamic='force-dynamic'
const no=()=>NextResponse.json({error:'unauthorized'},{status:401})
export async function GET(req){if(!isAdmin(req))return no();return NextResponse.json({config:await getConfig(),rows:await list()})}
export async function PUT(req){if(!isAdmin(req))return no()
 try{await setConfig(await req.json());return NextResponse.json({ok:true})}catch{return NextResponse.json({error:'save'},{status:500})}}
