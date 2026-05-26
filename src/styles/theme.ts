export const theme = {
  colors: {
    background: '#0a0a0f',
    surface: 'rgba(255, 255, 255, 0.05)',
    surfaceHover: 'rgba(255, 255, 255, 0.1)',
    primary: '#00f0ff',
    secondary: '#bd00ff',
    text: '#ffffff',
    textMuted: '#a0a0b0',
    border: 'rgba(255, 255, 255, 0.1)',
    error: '#ff3366',
    success: '#00ff9d',
  },
  shadows: {
    neonPrimary: '0 0 10px rgba(0, 240, 255, 0.5), 0 0 20px rgba(0, 240, 255, 0.3)',
    neonSecondary: '0 0 10px rgba(189, 0, 255, 0.5), 0 0 20px rgba(189, 0, 255, 0.3)',
    glass: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
  },
  transitions: {
    default: '0.3s ease',
    fast: '0.15s ease',
  },
  glass: `
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.05);
  `,
};
