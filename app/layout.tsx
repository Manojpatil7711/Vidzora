import type { Metadata } from "next";
import "./globals.css";
import "./about-contact.css";
const siteUrl="https://vidzora-pi.vercel.app";
export const metadata:Metadata={
 metadataBase:new URL(siteUrl),
 title:{default:"Free Online Image, PDF & Video Tools | Vidzora",template:"%s | Vidzora"},
 description:"13 practical free online tools to compress and resize images, reduce photos to a target KB size, convert and manage PDFs, and create video frames and GIFs.",
 applicationName:"Vidzora",
 alternates:{canonical:siteUrl+"/"},
 openGraph:{title:"Free Online Image, PDF & Video Tools | Vidzora",description:"Simple browser-first tools for images, PDFs and video creator tasks. No account required.",url:siteUrl+"/",siteName:"Vidzora",type:"website"},
 twitter:{card:"summary",title:"Free Online Image, PDF & Video Tools | Vidzora",description:"Compress images, prepare PDFs and create video assets with Vidzora."},
 robots:{index:true,follow:true},
 verification:{google:"4dCJJ9eYqXHJqOKHlvTEzfBfLo0TO4k1fthx0LYNL2E"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 const jsonLd={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":siteUrl+"/#website",url:siteUrl+"/",name:"Vidzora",description:"Free browser-first image, PDF and video utilities."},{"@type":"WebApplication","@id":siteUrl+"/#app",name:"Vidzora",url:siteUrl+"/",applicationCategory:"UtilitiesApplication",operatingSystem:"Web",isAccessibleForFree:true,featureList:["Image compression and target KB sizing","Image resizing, cropping and JPG PNG WebP conversion","JPG to PDF and PDF to JPG conversion","PDF compression and merging","Video frame and thumbnail creation","Video metadata viewer and short video to GIF creation"]}]};
 return <html lang="en"><head><meta name="google-adsense-account" content="ca-pub-9655050547873870"/><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9655050547873870" crossOrigin="anonymous"/></head><body>{children}<div aria-label="Sponsored referral" style={{width:"min(1100px,92%)",margin:"28px auto 32px",padding:"10px 12px",textAlign:"center",border:"1px solid rgba(148,163,184,.22)",borderRadius:"14px",background:"rgba(148,163,184,.05)"}}><div style={{fontSize:"10px",letterSpacing:"1.4px",textTransform:"uppercase",opacity:.72,marginBottom:"8px"}}>Sponsored referral</div><a href="https://hilltopads.com/?ref=398491" target="_blank" rel="nofollow sponsored noopener noreferrer" aria-label="Visit HilltopAds"><img src="https://static.hilltopads.com/other/banners/pub/huge_income/1100x90.gif" alt="HilltopAds publisher referral" loading="lazy" decoding="async" style={{display:"block",width:"100%",maxWidth:"1100px",height:"auto",margin:"0 auto",border:0}} /></a></div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/></body></html>;
}
