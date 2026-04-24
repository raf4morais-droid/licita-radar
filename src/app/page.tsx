import { 
  TrendingUp, 
  Target, 
  Clock, 
  DollarSign, 
  ChevronRight, 
  BadgeCheck,
  AlertCircle
} from 'lucide-react';
import styles from './page.module.css';

const stats = [
  { label: 'Licitações Ativas', value: '12', icon: Target, color: '#38bdf8' },
  { label: 'Taxa de Vitória', value: '64%', icon: TrendingUp, color: '#10b981' },
  { label: 'Próximos Prazos', value: '4', icon: Clock, color: '#f59e0b' },
  { label: 'Valor em Análise', value: 'R$ 2.4M', icon: DollarSign, color: '#8b5cf6' },
];

const recommendations = [
  { 
    id: '1', 
    title: 'Prestação de Serviços de TI - Prefeitura de SP', 
    value: 'R$ 450.000,00', 
    match: 95, 
    date: '28 Abr', 
    tag: 'Alta Probabilidade' 
  },
  { 
    id: '2', 
    title: 'Aquisição de Hardware - Governo Federal', 
    value: 'R$ 1.200.000,00', 
    match: 88, 
    date: '02 Mai', 
    tag: 'Grande Porte' 
  },
  { 
    id: '3', 
    title: 'Consultoria de Software - Câmara Municipal RJ', 
    value: 'R$ 180.000,00', 
    match: 82, 
    date: '05 Mai', 
    tag: 'Sugerido por IA' 
  },
];

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Bem-vindo, Admin</h1>
          <p className={styles.subtitle}>Aqui está o resumo da sua operação hoje.</p>
        </div>
        <button className="btn-primary">Nova Empresa</button>
      </header>

      <div className={styles.statsGrid}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="card">
              <div className={styles.statHeader}>
                <div 
                  className={styles.statIcon} 
                  style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
                >
                  <Icon size={24} />
                </div>
              </div>
              <div className={styles.statContent}>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statValue}>{stat.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.mainGrid}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Oportunidades Recomendadas</h2>
            <button className={styles.viewAll}>Ver Todas <ChevronRight size={16} /></button>
          </div>
          <div className={styles.list}>
            {recommendations.map((item) => (
              <div key={item.id} className={`${styles.listItem} glass`}>
                <div className={styles.itemInfo}>
                  <h3>{item.title}</h3>
                  <div className={styles.itemMeta}>
                    <span>{item.value}</span>
                    <span className={styles.separator}>•</span>
                    <span>Prazo: {item.date}</span>
                  </div>
                </div>
                <div className={styles.itemAction}>
                  <div className={styles.matchScore}>
                    <BadgeCheck size={16} color="#10b981" />
                    <span>{item.match}% Match</span>
                  </div>
                  <button className={styles.btnAction}>Analisar</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className={styles.aside}>
          <div className={styles.sectionHeader}>
            <h2>Alertas de Vencimento</h2>
          </div>
          <div className={styles.alerts}>
            <div className={`${styles.alertItem} glass`}>
              <AlertCircle size={20} color="#ef4444" />
              <div>
                <p>Certidão Negativa (RFB)</p>
                <span>Vence em 2 dias</span>
              </div>
            </div>
            <div className={`${styles.alertItem} glass`}>
              <AlertCircle size={20} color="#f59e0b" />
              <div>
                <p>Alvará de Funcionamento</p>
                <span>Vence em 15 dias</span>
              </div>
            </div>
          </div>

          <div className={styles.aiInsights}>
            <h3>Insights da IA</h3>
            <p>Identificamos um aumento de 15% em licitações de "Cloud Computing" no PNCP nos últimos 7 dias. Recomendamos atualizar suas tags.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
