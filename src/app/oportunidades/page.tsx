'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Calendar, MapPin, ExternalLink, Bookmark } from 'lucide-react';
import { getOpportunities, Opportunity } from '@/services/opportunityService';
import styles from './oportunidades.module.css';

export default function Oportunidades() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const data = await getOpportunities(1);
      setOpportunities(data);
      setLoading(false);
    }
    load();
  }, []);

  const loadMore = async () => {
    const nextPage = page + 1;
    const newData = await getOpportunities(nextPage);
    if (newData.length === 0) {
      setHasMore(false);
    } else {
      setOpportunities([...opportunities, ...newData]);
      setPage(nextPage);
    }
  };

  const filtered = opportunities.filter(op => 
    op.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    op.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Central de Oportunidades</h1>
          <p className={styles.subtitle}>Explore todas as licitações disponíveis nos portais oficiais.</p>
        </div>
      </header>

      <div className={styles.searchBar}>
        <div className={styles.searchInput}>
          <Search size={20} />
          <input 
            type="text" 
            placeholder="Buscar por objeto, órgão ou palavra-chave..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className={styles.btnFilter}>
          <Filter size={20} />
          <span>Filtros Avançados</span>
        </button>
      </div>

      <div className={styles.grid}>
        {loading ? (
          <div className={styles.loader}>Carregando oportunidades...</div>
        ) : (
          filtered.map((op) => (
            <div key={op.id} className={`${styles.card} card`}>
              <div className={styles.cardHeader}>
                <span className={styles.portalBadge}>{op.portal}</span>
                <button className={styles.btnFavorite}>
                  <Bookmark size={20} />
                </button>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.id}>ID: {op.externalId}</div>
                <h3 className={styles.title}>{op.title}</h3>
                <p className={styles.description}>{op.description}</p>
                
                <div className={styles.meta}>
                  <div className={styles.metaItem}>
                    <Calendar size={16} />
                    <span>Abertura: {new Date(op.dateOpening).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <MapPin size={16} />
                    <span>{op.location}</span>
                  </div>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.price}>
                  <span className={styles.priceLabel}>Valor Estimado</span>
                  <span className={styles.priceValue}>
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(op.value)}
                  </span>
                </div>
                <div className={styles.actions}>
                  <a href={op.editalUrl} target="_blank" className={styles.btnLink}>
                    <ExternalLink size={18} />
                    Edital
                  </a>
                  <button className="btn-primary">Análise IA</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {hasMore && !loading && (
        <div className={styles.pagination}>
          <button onClick={loadMore} className="btn-primary">Carregar Mais Oportunidades</button>
        </div>
      )}
    </div>
  );
}
