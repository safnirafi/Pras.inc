import React from 'react';

function renderInlineBold(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: 'var(--color-slate-900)' }}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function renderArticleContent(content) {
  const lines = content.split('\n').map((l) => l.trim());
  const blocks = [];
  let listItems = [];
  let listOrdered = false;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    const Tag = listOrdered ? 'ol' : 'ul';
    blocks.push(
      <Tag
        key={`${keyPrefix}-list`}
        style={{
          paddingLeft: '20px',
          marginBottom: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {listItems.map((item, idx) => (
          <li key={idx} style={{ color: 'var(--color-slate-700)', lineHeight: 1.7 }}>
            {renderInlineBold(item)}
          </li>
        ))}
      </Tag>
    );
    listItems = [];
  };

  lines.forEach((line, idx) => {
    if (!line) {
      flushList(idx);
      return;
    }
    if (line.startsWith('### ')) {
      flushList(idx);
      blocks.push(
        <h3 key={idx} style={{ fontSize: '1.15rem', color: 'var(--color-slate-900)', marginTop: '20px', marginBottom: '10px' }}>
          {line.slice(4)}
        </h3>
      );
      return;
    }
    if (line.startsWith('* ')) {
      if (listItems.length > 0 && listOrdered) flushList(idx);
      listOrdered = false;
      listItems.push(line.slice(2));
      return;
    }
    if (/^\d+\.\s+/.test(line)) {
      if (listItems.length > 0 && !listOrdered) flushList(idx);
      listOrdered = true;
      listItems.push(line.replace(/^\d+\.\s+/, ''));
      return;
    }
    flushList(idx);
    blocks.push(
      <p key={idx} style={{ marginBottom: '14px', color: 'var(--color-slate-700)', lineHeight: 1.8 }}>
        {renderInlineBold(line)}
      </p>
    );
  });

  flushList('end');
  return blocks;
}
