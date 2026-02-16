import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { AuthProvider } from "@/Context/AuthContext";



export const metadata: Metadata = {
  title: "User Task Project using NEXTjs",
  description: "User Task Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>  
        <Navbar/>
        {children}
        {/* <Footer/> */}
        </AuthProvider>
      </body>
    </html>
  );
}
