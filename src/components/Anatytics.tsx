import Script from 'next/script'

export default function Analytics({ GTAG = "G-S3NNLBH5YJ" }) {
    return (
        <>
            <Script async src={`https://www.googletagmanager.com/gtag/js?id=${GTAG}`} />
            <Script id="google-analytics">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GTAG}');
            `}
            </Script>

            <Script>
                {`
                   (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                   new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                   j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                   'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                   })(window,document,'script','dataLayer','GTM-KVD2WH7L');
            `}
            </Script>
            <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KVD2WH7L"
                height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
        </>
    )
}