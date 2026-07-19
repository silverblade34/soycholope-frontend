import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoyCholoPE — Tu Historia, A Tu Manera",
  description:
    "Descubre el origen de tu apellido, tu horóscopo andino y tu identidad peruana. ¡Orgullo peruano con humor de barrio!",
  keywords: ["SoyCholoPE", "apellido peruano", "horóscopo andino", "identidad peruana", "fiestas patrias"],
  openGraph: {
    title: "SoyCholoPE — Tu Historia, A Tu Manera",
    description: "Descubre el origen de tu apellido y tu identidad peruana. 100% hecho con orgullo y barrio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
