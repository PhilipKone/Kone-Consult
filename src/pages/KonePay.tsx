import React, { useEffect, useMemo } from 'react';

const KONE_PAY_BASE_URL = 'https://pay.codkon.com/';

export default function KonePay() {
  const targetUrl = useMemo(() => {
    const hashQuery = window.location.hash.includes('?')
      ? window.location.hash.split('?')[1]
      : '';
    const rawSearch = window.location.search || (hashQuery ? `?${hashQuery}` : '');
    const params = new URLSearchParams(rawSearch);

    if (!params.has('returnUrl')) {
      params.set('returnUrl', `${window.location.origin}/`);
    }

    const queryString = params.toString();
    return queryString ? `${KONE_PAY_BASE_URL}?${queryString}` : KONE_PAY_BASE_URL;
  }, []);

  useEffect(() => {
    if (navigator.userAgent === 'ReactSnap') return;
    window.location.replace(targetUrl);
  }, [targetUrl]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0e17',
        color: '#f8fafc',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '420px',
          width: '100%',
          padding: '2rem',
          borderRadius: '16px',
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <h1 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>
          Redirecting to Kone Pay…
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
          You are being securely transferred to the unified CODKON payment portal.
        </p>
        <a
          href={targetUrl}
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            borderRadius: '10px',
            background: '#0088FE',
            color: '#ffffff',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Continue to Kone Pay →
        </a>
      </div>
    </div>
  );
}