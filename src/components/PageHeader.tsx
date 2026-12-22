export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-sun">
      <div className="hero-in mx-auto max-w-6xl px-5 py-10 md:py-16">
        <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-5 max-w-[48ch] text-lg font-medium md:text-xl">{intro}</p>}
      </div>
    </section>
  );
}
