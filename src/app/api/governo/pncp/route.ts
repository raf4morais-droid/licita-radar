import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  
  const dataInicial = searchParams.get('dataInicial') || '20240101';
  const dataFinal = searchParams.get('dataFinal') || '20241231';
  const pagina = searchParams.get('pagina') || '1';
  const tamanhoPagina = searchParams.get('tamanhoPagina') || '10';

  const pncpUrl = `https://pncp.gov.br/api/pncp/v1/contratacoes?dataInicial=${dataInicial}&dataFinal=${dataFinal}&pagina=${pagina}&tamanhoPagina=${tamanhoPagina}`;

  try {
    const response = await fetch(pncpUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`PNCP API responded with status: ${response.status}`);
    }

    const data = await response.json();
    
    // Normalize data before sending to frontend
    const normalized = data.data.map((item: any) => ({
      id: `${item.numeroControlePNCP}`,
      externalId: item.numeroContratacao,
      title: item.objeto || 'Sem título',
      description: item.orgaoEntidade.razaoSocial,
      value: item.valorEstimado || 0,
      portal: 'PNCP',
      dateOpening: item.dataPublicacaoPncp,
      category: item.modalidadeNome,
      location: `${item.orgaoEntidade.municipioNome || 'N/A'} - ${item.orgaoEntidade.ufSigla || ''}`,
      editalUrl: `https://pncp.gov.br/app/editais/${item.numeroControlePNCP}`,
    }));

    return NextResponse.json({
      totalPaginas: data.totalPaginas,
      totalRegistros: data.totalRegistros,
      data: normalized
    });
  } catch (error: any) {
    console.error('Error fetching from PNCP:', error);
    return NextResponse.json({ error: 'Falha ao buscar dados do PNCP' }, { status: 500 });
  }
}
