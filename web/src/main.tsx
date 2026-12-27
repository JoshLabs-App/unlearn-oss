import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { isNativeShell } from './bridge/native';
import { installPackWatch } from './game/packWatch';
import { installSilentWebUpdater } from './lib/silent-update';
import './styles/app.css';

// 原生壳内：新热更包装好后当次重读书架（packWatch 自己只在壳里运行）
installPackWatch();

// 仅 Web / PWA 环境注册 Service Worker 与静默更新；原生壳内由 PackStore 接管
if (!isNativeShell()) {
  installSilentWebUpdater();
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
