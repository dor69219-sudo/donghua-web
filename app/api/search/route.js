import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  try {
    const res = await fetch(`https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=${query}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: 'Gagal ambil data Bilibili' }, { status: 500 });
  }
}
