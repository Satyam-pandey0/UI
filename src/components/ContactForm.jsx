export default function ContactForm() {
  return (
    <section className="py-12 px-4 md:px-16">
      <h2 className="text-2xl font-semibold mb-4">Connect With Us</h2>
      <form className="max-w-xl mx-auto space-y-4">
        <input className="w-full p-3 rounded-md bg-gray-700 text-white focus:ring-2 ring-blue-400" type="text" placeholder="Full Name" />
        <input className="w-full p-3 rounded-md bg-gray-700 text-white focus:ring-2 ring-blue-400" type="email" placeholder="Email" />
        <input className="w-full p-3 rounded-md bg-gray-700 text-white focus:ring-2 ring-blue-400" type="tel" placeholder="Phone Number" />
        <button type="submit" className="w-full bg-blue-400 text-black py-3 rounded-md hover:bg-blue-500 transition">Submit</button>
      </form>
    </section>
  );
}
