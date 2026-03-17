import { NextResponse } from 'next/server';
import { runAutomation } from '@/lib/automation/runAutomation';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const result = await runAutomation();
    
    if (result.success) {
      return NextResponse.json(result, { status: 200 });
    } else {
      return NextResponse.json(result, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
