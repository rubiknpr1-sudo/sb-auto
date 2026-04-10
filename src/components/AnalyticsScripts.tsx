'use client'

import Script from 'next/script'

interface AnalyticsScriptsProps {
  yandexMetrika: string
  googleAnalytics: string
}

export default function AnalyticsScripts({ yandexMetrika, googleAnalytics }: AnalyticsScriptsProps) {
  if (!yandexMetrika && !googleAnalytics) return null

  return (
    <>
      {/* Yandex.Metrika */}
      {yandexMetrika && (
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            window.__ymId = ${yandexMetrika};
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
            (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
            ym(${yandexMetrika}, "init", {
              clickmap:true,
              trackLinks:true,
              accurateTrackBounce:true,
              webvisor:true
            });
          `}
        </Script>
      )}

      {/* Google Analytics */}
      {googleAnalytics && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalytics}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${googleAnalytics}');
            `}
          </Script>
        </>
      )}
    </>
  )
}
