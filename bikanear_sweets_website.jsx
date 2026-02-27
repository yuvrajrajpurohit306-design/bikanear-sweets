import React, { useState, useEffect } from "react";
import { Phone, MapPin, Clock } from "lucide-react";

export default function BikanearSweetsWebsite() {
  const images = [
    "/images/picture1.jpeg",
    "/images/shop-entrance.jpeg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000); // change image every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-orange-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-orange-600 text-white p-6 shadow-md relative">
        <div className="max-w-6xl mx-auto text-center relative">
          {/* Left Corner Photo */}
          <img
            src="/images/guru-attar-singh.jpg"
            alt="Sant Guru Attar Singh Ji Maharaj"
            className="absolute left-0 top-0 w-20 h-20 object-cover rounded-full border-2 border-white shadow-md"
          />

          {/* Right Corner Photo */}
          <img
            src="/images/khetswar-maharaj.jpg"
            alt="Khetswar Maharaj"
            className="absolute right-0 top-0 w-20 h-20 object-cover rounded-full border-2 border-white shadow-md"
          />

          <h1 className="text-4xl font-extrabold tracking-wide">Bikanear Sweets</h1>
          <p className="text-xl font-semibold tracking-wide">ਬਿਕਾਨੇਰ ਸਵੀਟਸ</p>
          <p className="text-sm mt-1 font-light">Since 2013</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-14 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-wide mb-4">
          Fresh Sweets, Cakes & Snacks
        </h2>
        <p className="max-w-2xl mx-auto text-lg leading-relaxed">
          Located in Cheema Mandi, District Sangrur (Punjab), near Gurudwara Nanaksar.
          We serve fresh sweets, bakery items, snacks and cold drinks.
        </p>
      </section>

      {/* Automatic Image Slider */}
      <section className="py-12 px-6 bg-white text-center">
        <h3 className="text-3xl font-bold tracking-wide mb-6">Gallery</h3>
        <div className="max-w-4xl mx-auto relative">
          <img
            src={images[currentIndex]}
            alt="Bikanear Sweets Gallery"
            className="w-full h-[400px] object-cover rounded-lg shadow-md transition-all duration-700"
          />
        </div>
      </section>

      {/* Hall Section */}
      <section className="py-12 px-6 text-center">
        <h3 className="text-3xl font-bold tracking-wide mb-4">Hall Available</h3>
        <p className="text-lg leading-relaxed">
          Hall capacity 40–50 persons for Birthday Party, Shagun & small events.
        </p>
        <p className="font-semibold mt-2">For booking call 1 day before program.</p>
      </section>

      {/* Contact Section */}
      <section className="py-12 px-6 bg-white text-center">
        <h3 className="text-3xl font-bold tracking-wide mb-6">Contact Us</h3>
        <div className="space-y-4 text-lg">
          <div>
            <MapPin className="mx-auto mb-2" />
            <p>Near Gurudwara Nanaksar, Cheema Mandi, Sangrur, Punjab</p>
          </div>
          <div>
            <Phone className="mx-auto mb-2" />
            <p>+91 90236 18999</p>
            <p>+91 80141 18999</p>
          </div>
          <div>
            <Clock className="mx-auto mb-2" />
            <p>Open Daily: 6:00 AM – 10:00 PM</p>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-10 px-6 text-center bg-white">
        <h3 className="text-2xl font-semibold mb-6">Owner</h3>
        <div className="flex flex-col items-center">
          <img
            src="/images/owner.jpg"
            alt="Owner Mohinder Singh Rajpurohit"
            className="w-48 h-48 object-cover rounded-full shadow-lg border-4 border-orange-500"
          />
          <p className="mt-4 text-2xl font-bold tracking-wide">
            Mohinder Singh Rajpurohit
          </p>
          <p className="text-sm text-gray-600">Established in 2013</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-600 text-white text-center p-4 text-sm tracking-wide">
        © {new Date().getFullYear()} Bikanear Sweets | All Rights Reserved
      </footer>
    </div>
  );
}
