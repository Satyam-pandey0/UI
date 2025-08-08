export default function Sidebar() {
  return (
    <aside className="w-full md:w-1/4 bg-black text-white p-6 flex flex-col space-y-6 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-400">VAYUZ</h1>
      <button className="bg-blue-400 text-black py-2 rounded-md hover:bg-blue-500 transition">Contact Us</button>
      <nav>
        <ul className="space-y-3">
          {['App Development', 'Challenges', 'Hire Developer', 'Community'].map(item => (
            <li key={item} className="hover:text-blue-400 cursor-pointer">{item}</li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

