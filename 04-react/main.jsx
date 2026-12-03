import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function ProposalForm() {
  const [title, setTitle] = useState('');
  const [proposals, setProposals] = useState([]);

  function submit(event) {
    event.preventDefault();
    const text = title.trim();
    if (!text) return;
    const proposal = { id: crypto.randomUUID(), title: text };
    setProposals((current) => [...current, proposal]);
    setTitle('');
  }

  return (
    <main>
      <h1>React proposal form</h1>
      <form onSubmit={submit}>
        <label htmlFor="title">Project title</label>{' '}
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={120} />
        {' '}<button type="submit">Add proposal</button>
      </form>
      <ul aria-label="Submitted proposals">
        {proposals.map((proposal) => <li key={proposal.id}>{proposal.title}</li>)}
      </ul>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<ProposalForm />);
