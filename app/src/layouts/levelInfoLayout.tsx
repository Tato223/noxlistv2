import Header from "../components/header.tsx";
import RecordsContainer from "../components/recordsContainer.tsx";
import Sidebar from "../components/sidebar.tsx";

export default function LevelInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <main className="grid grid-cols-7 max-h-1/1 h-screen max-sm:grid-cols-1 max-md:grid-cols-1 ">
        <aside className=" col-span-2 h-[80vh] flex-col mt-6 ml-4 max-sm:hidden max-md:hidden max-w-7/10 min-w-fit mr-2">
          <Sidebar />
        </aside>
        <section className="h-[60-dvh] col-span-3 mt-2 max-h-[80-vh] flex justify-center max-w-9/10 ml-0 max-sm:justify-center max-sm:max-w-9/10 max-sm:mx-2 max-md:max-9/10 max-md:m-8 ">
          {children}
        </section>
        <section className=" col-span-2 mt-4 h-fit max-h-[80vh] flex justify-center w-full ml-0 p-2">
          <RecordsContainer />
        </section>
      </main>
    </div>
  );
}
