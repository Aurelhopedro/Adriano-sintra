import { useOnlineStatus } from '@/hooks/useOnlineStatus';

/**
 * Mostra um banner discreto quando a aplicação está offline.
 * Desaparece automaticamente quando a ligação volta.
 */
export default function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        background: 'rgba(20, 20, 30, 0.95)',
        border: '1px solid rgba(212, 168, 83, 0.4)',
        borderRadius: '12px',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(12px)',
        color: '#D4A853',
        fontSize: '13px',
        fontFamily: 'inherit',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontSize: '16px' }}>📵</span>
      <span>Modo offline — tudo continua disponível</span>
    </div>
  );
}
