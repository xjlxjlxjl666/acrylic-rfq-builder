import { useState } from 'react';

function download(text, filename) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1200);
}

export default function EnquiryPreview({ result }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(result.text);
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = result.text;
      area.setAttribute('readonly', 'readonly');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <aside className="panel preview">
      <div className="panel-head preview-head">
        <h2>Your enquiry</h2>
        <div className="preview-actions">
          <button type="button" className="btn" onClick={copy}>
            {copied ? 'Copied' : 'Copy text'}
          </button>
          <button type="button" className="btn ghost" onClick={() => download(result.text, result.filename)}>
            Download .txt
          </button>
        </div>
      </div>
      <pre className="output" aria-live="polite">{result.text}</pre>
      <p className="preview-note">
        {result.words} words generated locally. Edit anything before you send it.
      </p>
    </aside>
  );
}
