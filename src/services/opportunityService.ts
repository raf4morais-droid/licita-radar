export interface Opportunity {
  id: string;
  externalId: string;
  title: string;
  description: string;
  value: number;
  portal: string;
  dateOpening: string;
  category: string;
  location: string;
  editalUrl: string;
}

// Real data fetching from our proxy API
export async function getOpportunities(pagina: number = 1): Promise<Opportunity[]> {
  try {
    // Current date range (last 30 days to future)
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
    const nextYear = new Date(now.getTime() + (365 * 24 * 60 * 60 * 1000));

    const formatDate = (date: Date) => date.toISOString().split('T')[0].replace(/-/g, '');
    
    const params = new URLSearchParams({
      dataInicial: formatDate(thirtyDaysAgo),
      dataFinal: formatDate(nextYear),
      pagina: pagina.toString(),
      tamanhoPagina: '20'
    });

    const response = await fetch(`/api/governo/pncp?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch from proxy');
    }

    const json = await response.json();
    return json.data;
  } catch (error) {
    console.error('Error in opportunityService:', error);
    return [];
  }
}
