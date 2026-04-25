export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get('q') || 'donghua';
  
  try {
    const res = await fetch(
      `https://api.bilibili.com/x/web-interface/search/type?search_type=media&keyword=${keyword}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
          'Referer': 'https://www.bilibili.com/'
        }
      }
    );
    
    if (!res.ok) throw new Error('Bilibili Gagal dihubungi');
    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Gagal', details: error.message }, { status: 500 });
  }
}
