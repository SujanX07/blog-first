import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-[#0d0d0f] to-[#111114]">
      <div className="max-w-7xl  px-6 lg:px-20 py-28 flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left space-y-6 ">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Discover New Places
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl lg:text-2xl leading-relaxed max-w-xl mx-auto lg:mx-0">
            Explore  articles on technology, lifestyle, travel, business, and design. Stay inspired with professional insights from industry leaders.
          </p>
          <Link
            href="#featured"
            className="  inline-block bg-rose-900 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            Explore Now
          </Link>
        </div>
        <div className="flex-1 relative">
          <img
            src="https://media.istockphoto.com/id/1498322832/photo/indian-businesspeople-clapping-and-appreciating-businessman-at-conference-company-is-greeting.webp?a=1&b=1&s=612x612&w=0&k=20&c=5PhoU9KO4gdivOuY93kPuXG4gsd8wd34CeXsK1IPLrI="
            alt="Hero"
            className="w-full rounded-3xl shadow-2xl object-cover max-h-[500px] mx-auto lg:mx-0"
          />
        </div>
      </div>
    </section>
  );
}
