export default function Sidebar() {
  return (
    <div className="bg-[var(--header-color)] text-white m-2 p-2 w-full ">
      <h2 className="text-xl font-bold mb-4">Sidebar</h2>
      <ul className="space-y-2">
        <li>
          <a href="/" className="text-white-200">
            News
          </a>
        </li>
        <li>
          <a href="/list" className="text-white-200">
            List
          </a>
        </li>
        <li>
          <a href="/rankings" className="text-white-200">
            Rankings
          </a>
        </li>
      </ul>
    </div>
  );
}
