import Header from "../components/header.tsx";
import ListContainer from "../components/listContainer.tsx";
import Sidebar from "../components/sidebar.tsx";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="grid grid-cols-4 gap-4 max-h-1/1 h-screen">
        <aside className="col-span-1 h-[80%] h-[80vh] flex-col mt-4">
          <Sidebar />
        </aside>
        <section className="col-span-3 m-2 max-h-screen">
          <ListContainer />
        </section>
      </main>
    </div>
  );
}
