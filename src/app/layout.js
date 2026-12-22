import { Iceland, Gravitas_One } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const iceland = Iceland({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-iceland" 
});

const gravitas = Gravitas_One({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gravitas" 
});

export const metadata = {
  title: "Aayush Malla | Frontend Developer",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron&family=Gruppo&family=Space+Grotesk&family=Cinzel&family=Space+Mono&family=Montserrat&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body 
        className={`${iceland.variable} ${gravitas.variable} antialiased min-h-screen`}
        suppressHydrationWarning={true}
      >
        <SmoothScroll>
        {children}
        </SmoothScroll>
      </body>
    </html>
  );
}