export default function Footer() {
  return (
    <footer className="py-8 bg-gray-900 text-gray-400 px-4 md:px-16">
      <p className="mb-4">For any collaborative projects or enquiries, feel free to connect with us.</p>
      <strong className="text-white block mb-4">vayuz.com</strong>
      <nav className="space-x-4">
        {['Events', 'Gen AI', 'Careers', 'Case Study', 'SME Talks'].map(link => (
          <a key={link} href="#" className="hover:text-white">{link}</a>
        ))}
      </nav>
    </footer>
  );
}
