import Header from "../components/header.tsx";
import Sidebar from "../components/sidebar.tsx";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <main className="grid grid-cols-4 gap-4 max-h-1/1 h-screen max-sm:grid-cols-1">
        <aside className="pr-12 col-span-1 h-[80%] h-[80vh] flex-col mt-4 ml-4 max-sm:hidden">
          <Sidebar />
        </aside>
        <section className="col-span-3 m-2 max-h-screen flex justify-left">
          {children}
        </section>
      </main>
    </div>
  );
}
