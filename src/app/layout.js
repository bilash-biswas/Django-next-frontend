
import "./globals.css";
import { StoreProvider } from "./StoreProvider";
import Navigation from "@/components/Navigation";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation />
            <main>{children}</main>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
