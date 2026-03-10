import Footer from "./Footer";
import Navbar from "./Navbar";

export default function PageWrapper({ children }) {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="min-h-screen pt-24">{children}</main>
      <Footer />
    </div>
  );
}
