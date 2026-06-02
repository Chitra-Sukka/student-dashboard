export default function Sidebar() {
  return (
    <nav className="hidden lg:block bg-zinc-900 border-r border-zinc-800 p-4 min-h-screen">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>

      <ul className="space-y-4">
        <li className="cursor-pointer hover:text-cyan-400">
          Home
        </li>

        <li className="cursor-pointer hover:text-cyan-400">
          Courses
        </li>

        <li className="cursor-pointer hover:text-cyan-400">
          Analytics
        </li>

        <li className="cursor-pointer hover:text-cyan-400">
          Settings
        </li>
      </ul>
    </nav>
  );
}