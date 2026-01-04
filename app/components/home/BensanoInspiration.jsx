"use client";
import Image from "next/image";

export default function BensanoInspiration() {
  return (
    <section className="relative max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24 py-24 overflow-hidden bg-primary">
      {/*  MAIN WRAPPER — SAME AS HEADER */}
      <div
        className="relative 
       max-w-[1600px] mx-auto px-3 sm:px-4 md:px-6 lg:px-16 xl:px-24
      "
      >
        {/* BIG BACKGROUND LOGO */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Image
            src="/images/logo.svg"
            alt="Bensano Logo"
            width={800}
            height={800}
            className="object-cover opacity-10"
          />
        </div>
        {/* MAIN HEADER */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest mb-2 text-primary">
            BUILD SAFER HEALTHCARE
          </h1>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest text-primary">
            NOT JUST SYSTEMS
          </h2>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 items-start">
          {/* LEFT SIDE */}
          <div className="space-y-12">
            <div>
              <h4 className="text-sm font-semibold mb-3 text-primary tracking-wide uppercase">
                Your Safety, Our Priority
              </h4>

              <h3 className="text-light-black text-4xl mb-2 uppercase tracking-wide">
                Premium Disinfection
              </h3>
              <h3 className="text-xl text-light-black uppercase mb-4 tracking-wide">
                Solutions for Healthcare
              </h3>
            </div>
          </div>

          {/* CENTER IMAGE */}
          <div className="flex justify-center">
            <div className="relative w-[580px] h-[400px]">
              <Image
                src="/images/products.png"
                alt="Bensano Product "
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col h-full justify-end">
            <h4 className="text-lg text-primary font-medium">
              Faster • Safer • Stronger
            </h4>
            <p className="text-grey leading-relaxed mt-3">
              Bensano delivers industry leading infection control products
              trusted by hospitals, laboratories, and critical environments. Our
              solutions ensure rapid action, maximum safety, and superior
              microbial elimination to protect your staff and patients.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
