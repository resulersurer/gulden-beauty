import "./globals.css"; import type { Metadata } from "next";
export const metadata:Metadata={title:"GMVA Beauty | Güzellik, senin imzan.",description:"Nail, makeup, brows & lashes ve foot spa deneyimi."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="tr"><body>{children}</body></html>}
