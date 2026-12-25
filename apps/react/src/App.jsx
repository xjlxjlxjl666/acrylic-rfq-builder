import { useMemo, useState } from 'react';
import { buildEnquiry, emptyForm } from '@jayi/rfq-core';

import Layout from './components/Layout.jsx';
import SpecForm from './components/SpecForm.jsx';
import EnquiryPreview from './components/EnquiryPreview.jsx';
import ReceiverCard from './components/ReceiverCard.jsx';

export default function App() {
  const [form, setForm] = useState(emptyForm);

  const result = useMemo(() => buildEnquiry(form), [form]);

  const change = (name, value) => {
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const reset = () => {
    setForm(emptyForm());
  };

  return (
    <Layout>
      <section className="tool wrap">
        <SpecForm form={form} onChange={change} onReset={reset} />
        <EnquiryPreview result={result} />
      </section>
      <ReceiverCard />
    </Layout>
  );
}
