import Header from "../components/header.tsx";
import Sidebar from "../components/sidebar.tsx";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="grid grid-cols-4 max-h-screen h-screen">
        <aside className="col-span-1 h-8/10">
          <Sidebar />
        </aside>
        <div className="col-span-3">
          <h1 className="text-4xl font-bold text-white text-center">
            Welcome to the Home Page
          </h1>
        </div>
      </main>
    </div>
  );
}
