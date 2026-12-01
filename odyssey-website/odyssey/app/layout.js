import './globals.css'
export const metadata={title:'Odyssey: Beyond the Horizon | E-Cell, KITS Guntur',description:'A two-day entrepreneurship simulation by E-Cell, KITS Guntur. Build a startup, face a crisis, pitch to investors.',openGraph:{title:'Odyssey: Beyond the Horizon',description:'A two-day entrepreneurship voyage by E-Cell, KITS Guntur.',images:['/logos/odyssey.jpg']}}
export const viewport={themeColor:'#06141f',viewportFit:'cover',width:'device-width',initialScale:1}
export default function Root({children}){return(<html lang="en"><head>
<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"/></head><body>{children}</body></html>)}
