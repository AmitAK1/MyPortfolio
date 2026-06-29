import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap"
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Amit Kamble | AI Engineer";
const description =
  "AI Engineer building LLM, computer vision, and agentic systems with a focus on scalable AI infrastructure.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Amit Kamble",
    "AI Engineer",
    "Machine Learning",
    "Computer Vision",
    "LLM",
    "Agentic Systems",
    "IIITDM Kancheepuram"
  ],
  authors: [{ name: "Amit Kamble" }],
  creator: "Amit Kamble",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Amit Kamble",
    images: [
      {
        url: "/assets/profile.png",
        width: 360,
        height: 360,
        alt: "Amit Kamble"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/profile.png"]
  }
};

export const viewport: Viewport = {
  themeColor: "#0F1117"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=window.sessionStorage;void s&&s.getItem}catch(e){try{Object.defineProperty(window,'sessionStorage',{value:(function(){var store={};return{getItem:function(k){return store[k]??null},setItem:function(k,v){store[k]=String(v)},removeItem:function(k){delete store[k]},clear:function(){store={}}}})(),configurable:true});}catch(e2){/* ignore */}}window.addEventListener('unhandledrejection',function(evt){try{var reason=evt.reason;if(reason&&reason.message&&reason.message.indexOf('sessionStorage')!==-1){evt.preventDefault();console.warn('Suppressed sessionStorage SecurityError',reason);}}catch(_){}});})();`
          }}
        />
      </head>
      <body className={`${heading.variable} ${body.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
