import React, { useMemo } from 'react';
import { DataTable } from '../components/Table/DataTable';
import { mockClientContacts, mockClients } from '../mock';

export function ContactsPage({ onOpenContactModal }) {
  const data = useMemo(() => {
    return mockClientContacts.map((c, idx) => {
      const cl = mockClients.find((x) => x.id === c.clientId) || { name: 'Unknown' };
      return { id: c.id ?? idx + 1, clientName: cl.name, ...c };
    });
  }, []);

  const columns = useMemo(
    () => [
      {
        id: 'clientName',
        label: 'Client',
        letter: 'A',
        minWidth: 240,
        render: (row) => (
          <span className="cell-bold" style={{ color: '#0e7490', cursor: 'pointer' }}>
            {row.clientName}
          </span>
        ),
      },
      {
        id: 'type',
        label: 'Type',
        letter: 'B',
        minWidth: 110,
        render: (row) => (
          <span style={{ fontSize: 11, background: '#e0f2fe', color: '#0e7490', padding: '1px 6px', borderRadius: 2 }}>
            {row.type}
          </span>
        ),
      },
      { id: 'n1', label: 'Contact 1', letter: 'C', minWidth: 150, render: (row) => row.n1 || '—' },
      { id: 't1', label: 'Title', letter: 'D', minWidth: 130, render: (row) => row.t1 || '—' },
      { id: 'e1', label: 'Email', letter: 'E', minWidth: 190, render: (row) => <span style={{ color: '#1d4ed8' }}>{row.e1 || '—'}</span> },
      { id: 'p1', label: 'Phone', letter: 'F', minWidth: 130, render: (row) => row.p1 || '—' },
      { id: 'n2', label: 'Contact 2', letter: 'G', minWidth: 150, render: (row) => row.n2 || '—' },
      { id: 'e2', label: 'Email 2', letter: 'H', minWidth: 190, render: (row) => <span style={{ color: '#1d4ed8' }}>{row.e2 || '—'}</span> },
      { id: 'n3', label: 'Contact 3', letter: 'I', minWidth: 150, render: (row) => row.n3 || '—' },
      { id: 'e3', label: 'Email 3', letter: 'J', minWidth: 190, render: (row) => <span style={{ color: '#1d4ed8' }}>{row.e3 || '—'}</span> },
      { id: 'actions', label: 'Actions', letter: 'K', minWidth: 110, render: () => <span className="cell-link" onClick={onOpenContactModal}>✏️ Edit</span> },
    ],
    [onOpenContactModal]
  );

  return <DataTable columns={columns} data={data} rowKey="id" />;
}

export default function Contacts() {
  return <ContactsPage />;
}

