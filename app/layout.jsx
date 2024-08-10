import { Oswald } from "next/font/google";
import "@/assets/stylesheets/main.scss";

const oswald = Oswald({ subsets: ["latin"] });

export const metadata = {
  title: "Sumus",
  description: "Sumus is a modern software consulting software startup native to Colima. ✨",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={oswald.className}>
        {children}
      </body>
    </html>
  );
}
