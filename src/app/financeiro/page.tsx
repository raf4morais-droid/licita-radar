'use client';

import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import styles from './financeiro.module.css';

const transactions = [
  { id: '1', title: 'Pagamento Edital - TRE SP', type: 'expense', value: 'R$ 1.500,00', date: '12 Abr', category: 'Taxas' },
  { id: '2', title: 'Consultoria Técnica - Hardware', type: 'expense', value: 'R$ 5.000,00', date: '10 Abr', category: 'Serviços' },
  { id: '3', title: 'Recebimento - Prefeitura SP', type: 'income', value: 'R$ 45.000,00', date: '05 Abr', category: 'Contrato' },
  { id: '4', title: 'Software Licenses - Gov Federal', type: 'expense', value: 'R$ 12.000,00', date: '01 Abr', category: 'Suprimentos' },
];

export default function Financeiro() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Financeiro</h1>
          <p className={styles.subtitle}>Controle de custos, receitas e ROI por licitação.</p>
        </div>
        <div className={styles.balance}>
          <div className={styles.balanceInfo}>
            <span className={styles.balanceLabel}>Saldo Atual</span>
            <span className={styles.balanceValue}>R$ 124.500,00</span>
          </div>
          <button className="btn-primary">Conciliar API</button>
        </div>
      </header>

      <div className={styles.stats}>
        <div className="card">
          <div className={styles.statIcon} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Receita Total</span>
            <span className={styles.statValue}>R$ 350.000,00</span>
            <span className={styles.statTrend}><ArrowUpRight size={14} /> +12%</span>
          </div>
        </div>
        <div className="card">
          <div className={styles.statIcon} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
            <TrendingDown size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>Custos Operacionais</span>
            <span className={styles.statValue}>R$ 45.200,00</span>
            <span className={styles.statTrend} style={{ color: '#ef4444' }}><ArrowDownRight size={14} /> +5%</span>
          </div>
        </div>
        <div className="card">
          <div className={styles.statIcon} style={{ background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8' }}>
            <Wallet size={24} />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>ROI Médio</span>
            <span className={styles.statValue}>240%</span>
            <span className={styles.statTrend}><ArrowUpRight size={14} /> +2%</span>
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <section className={styles.history}>
          <div className={styles.sectionHeader}>
            <h2>Fluxo de Caixa</h2>
            <button className={styles.btnFilter}>Filtrar Período</button>
          </div>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th>Valor</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div className={styles.txTitle}>
                      <div className={`${styles.dot} ${styles[t.type]}`} />
                      {t.title}
                    </div>
                  </td>
                  <td><span className={styles.tag}>{t.category}</span></td>
                  <td>{t.date}</td>
                  <td className={styles[t.type]}>
                    {t.type === 'expense' ? '- ' : '+ '}
                    {t.value}
                  </td>
                  <td><button className={styles.btnMore}><MoreVertical size={16} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside className={styles.contracts}>
          <div className={styles.sectionHeader}>
            <h2>Lucro por Contrato</h2>
          </div>
          <div className={styles.contractList}>
            <div className={`${styles.contractItem} glass`}>
              <div className={styles.contractHeader}>
                <h4>TI - Prefeitura SP</h4>
                <span className={styles.roi}>ROI 300%</span>
              </div>
              <div className={styles.progress}>
                <div className={styles.progressBar} style={{ width: '75%' }} />
              </div>
              <div className={styles.contractMeta}>
                <span>Receita: R$ 450k</span>
                <span>Lucro: R$ 337k</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
