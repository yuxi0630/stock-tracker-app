// d:\F\stocks_app\stocks_app\hooks\useTradingViewWidget.tsx
'use client';
import { useEffect, useRef } from 'react'

const useTradingViewWidget = (scriptUrl: string, config: Record<string, unknown>, height = 600) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    if (containerRef.current.dataset.loaded) return;

    // Create widget container div
    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    widgetDiv.style.width = '100%';
    widgetDiv.style.height = `${height}px`;
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.innerHTML = JSON.stringify(config);

    // Handle script errors gracefully
    script.onerror = (error) => {
      console.warn('TradingView script load error:', error);
    };

    containerRef.current.appendChild(script);
    containerRef.current.dataset.loaded = "true";

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
        delete containerRef.current.dataset.loaded;
      }
    }

  }, [scriptUrl, config, height]);

  return containerRef;
}

export default useTradingViewWidget