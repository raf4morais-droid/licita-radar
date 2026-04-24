'use client';

import { useState } from 'react';
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Calendar, 
  DollarSign 
} from 'lucide-react';
import styles from './crm.module.css';

interface BiddingTask {
  id: string;
  title: string;
  company: string;
  value: string;
  deadline: string;
}

interface Column {
  id: string;
  title: string;
  tasks: BiddingTask[];
}

const initialColumns: Column[] = [
  {
    id: 'identified',
    title: 'Identificadas',
    tasks: [
      { id: '1', title: 'TI - Prefeitura SP', company: 'Tech Solutions', value: 'R$ 450k', deadline: '28/04' },
      { id: '2', title: 'Hardware - Gov Federal', company: 'Tech Solutions', value: 'R$ 1.2M', deadline: '02/05' },
    ]
  },
  {
    id: 'analysis',
    title: 'Em Análise',
    tasks: [
      { id: '3', title: 'Consultoria - Câmara RJ', company: 'Consultoria Prime', value: 'R$ 180k', deadline: '05/05' },
    ]
  },
  {
    id: 'preparation',
    title: 'Preparação',
    tasks: [
      { id: '4', title: 'Software - Exército', company: 'Tech Solutions', value: 'R$ 900k', deadline: '10/05' },
    ]
  },
  {
    id: 'sent',
    title: 'Enviadas',
    tasks: [
      { id: '5', title: 'Suporte - TRE SP', company: 'Tech Solutions', value: 'R$ 300k', deadline: '15/04' },
    ]
  }
];

export default function CRM() {
  const [columns] = useState<Column[]>(initialColumns);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>CRM de Licitações</h1>
          <p className={styles.subtitle}>Acompanhe o funil de vendas e o status de cada oportunidade.</p>
        </div>
        <div className={styles.actions}>
          <div className={styles.search}>
            <Search size={18} />
            <input type="text" placeholder="Filtrar oportunidades..." />
          </div>
          <button className="btn-primary">
            <Plus size={20} />
            Nova Oportunidade
          </button>
        </div>
      </header>

      <div className={styles.board}>
        {columns.map((column) => (
          <div key={column.id} className={styles.column}>
            <div className={styles.columnHeader}>
              <h3>{column.title}</h3>
              <span className={styles.count}>{column.tasks.length}</span>
            </div>

            <div className={styles.taskList}>
              {column.tasks.map((task) => (
                <div key={task.id} className={`${styles.taskCard} glass`}>
                  <div className={styles.taskHeader}>
                    <span className={styles.company}>{task.company}</span>
                    <button className={styles.btnMore}>
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                  <h4 className={styles.taskTitle}>{task.title}</h4>
                  <div className={styles.taskFooter}>
                    <div className={styles.taskMeta}>
                      <DollarSign size={14} />
                      <span>{task.value}</span>
                    </div>
                    <div className={styles.taskMeta}>
                      <Calendar size={14} />
                      <span>{task.deadline}</span>
                    </div>
                  </div>
                </div>
              ))}
              <button className={styles.btnAddCard}>
                <Plus size={16} />
                Adicionar Card
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
