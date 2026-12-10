import Link from "next/link";
import CupArt from "@/components/CupArt";
import MenuSection from "@/components/MenuSection";

const FEATURES = [
  ["Small-batch roasts", "Beans roasted weekly in small lots, so every cup tastes like it should."],
  ["Baked each morning", "Croissants, loaves and cookies out of our oven before the doors open."],
  ["A place to linger", "Soft light, big tables, quick Wi-Fi and nobody rushing you out."],
];

const HOURS = [
  ["Monday – Friday", "7:00 – 19:00"],
  ["Saturday", "8:00 – 20:00"],
  ["Sunday", "9:00 – 17:00"],
];

export default function Home() {
  return (
    <>
      <header className="bg-forest text-cream">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="font-display text-2xl">
            Ember <span className="text-apricot">&amp;</span> Oat
          </a>
          <div className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#menu" className="hover:text-apricot">Menu</a>
            <a href="#story" className="hidden hover:text-apricot sm:inline">Our story</a>
            <a href="#visit" className="hover:text-apricot">Visit</a>
          </div>
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-12 md:grid-cols-2">
          <div>
            <p className="font-hand text-3xl text-apricot">Your neighbourhood coffee house</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              Slow mornings, <em className="text-apricot">strong</em> coffee.
            </h1>
            <p className="mt-6 max-w-md text-lg text-sand">
              We roast in small batches, steam with care and keep a warm seat waiting for you.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#menu" className="btn btn-primary">See the menu</a>
              <a href="#visit" className="btn border border-cream/30 hover:bg-cream/10">Find us</a>
            </div>
          </div>
          <CupArt />
        </div>
      </header>

      <main>
        <section id="story" className="mx-auto grid max-w-6xl gap-10 px-6 pt-24 md:grid-cols-3">
          {FEATURES.map(([title, text], i) => (
            <div key={title} className="border-t-2 border-clay pt-5">
              <p className="font-hand text-3xl text-clay">0{i + 1}</p>
              <h2 className="mt-2 font-display text-2xl">{title}</h2>
              <p className="mt-3 leading-relaxed text-moss">{text}</p>
            </div>
          ))}
        </section>

        <MenuSection />

        <section id="visit" className="bg-sand">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl">Come say hello</h2>
              <p className="mt-5 leading-relaxed text-moss">
                12 Roaster’s Lane, Old Town
                <br />
                hello@emberandoat.example
              </p>
            </div>
            <dl className="rounded-3xl bg-cream p-8">
              {HOURS.map(([day, time]) => (
                <div key={day} className="flex justify-between border-b border-sand py-4 last:border-0">
                  <dt className="font-medium">{day}</dt>
                  <dd className="text-moss">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-forest px-6 py-10 text-center text-sm text-sand">
        <p>© Ember &amp; Oat. Brewed with Next.js and Supabase.</p>
        <Link href="/admin" className="mt-2 inline-block underline hover:text-apricot">Staff login</Link>
      </footer>
    </>
  );
}
