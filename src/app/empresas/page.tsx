'use client';

import { useState } from 'react';
import { Building2, Plus, MoreVertical, FileCheck, AlertTriangle } from 'lucide-react';
import styles from './empresas.module.css';

interface Company {
  id: string;
  name: string;
  cnpj: string;
  cnae: string;
  status: 'regular' | 'pendente';
  docsCount: number;
}

const initialCompanies: Company[] = [
  {
    id: '1',
    name: 'Tech Solutions Ltda',
    cnpj: '12.345.678/0001-90',
    cnae: '62.01-5-01 - Desenvolvimento de programas de computador',
    status: 'regular',
    docsCount: 12
  },
  {
    id: '2',
    name: 'Consultoria Prime ME',
    cnpj: '98.765.432/0001-21',
    cnae: '70.20-4-00 - Consultoria em gestão empresarial',
    status: 'pendente',
    docsCount: 8
  }
];

export default function Empresas() {
  const [companies] = useState<Company[]>(initialCompanies);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Minhas Empresas</h1>
          <p className={styles.subtitle}>Gerencie os perfis das empresas vinculadas à sua conta.</p>
        </div>
        <button className="btn-primary">
          <Plus size={20} />
          Cadastrar Empresa
        </button>
      </header>

      <div className={styles.grid}>
        {companies.map((company) => (
          <div key={company.id} className={`${styles.card} card`}>
            <div className={styles.cardHeader}>
              <div className={styles.companyIcon}>
                <Building2 size={24} />
              </div>
              <button className={styles.btnMore}>
                <MoreVertical size={20} />
              </button>
            </div>

            <div className={styles.cardBody}>
              <h3 className={styles.name}>{company.name}</h3>
              <div className={styles.cnpj}>CNPJ: {company.cnpj}</div>
              <p className={styles.cnae}>{company.cnae}</p>
              
              <div className={styles.statusRow}>
                {company.status === 'regular' ? (
                  <div className={`${styles.status} ${styles.regular}`}>
                    <FileCheck size={16} />
                    <span>Regular</span>
                  </div>
                ) : (
                  <div className={`${styles.status} ${styles.pending}`}>
                    <AlertTriangle size={16} />
                    <span>Documentos Pendentes</span>
                  </div>
                )}
                <span className={styles.docsCount}>{company.docsCount} Documentos</span>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <button className={styles.btnSecondary}>Ver Documentos</button>
              <button className={styles.btnSecondary}>Editar Perfil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
