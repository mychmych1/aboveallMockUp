import Image from "next/image";
import { poppins } from "./fonts";
import NavBar from "./components/NavBar";
import Cards from "./components/Cards";

export const metadata = {
  title: "Above All Personnel",
  description: "Staffing made simple",
};

export default function Home() {
  return (
    <div className="w-full">

      <NavBar />
{/* HERO */}
<section
  className="
  hero-bg
    relative w-full
    h-80        
    sm:h-100     
    md:h-125    
    lg:h-`50`     
    bg-cover bg-center bg-fixed
    px-4 sm:px-6 md:px-10
  "
  style={{ backgroundImage: "url('/images/hero.jpg')" }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

  {/* Content */}
  <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-6">
    <h1
      className="
        hero-title text-white
        text-3xl sm:text-4xl md:text-5xl lg:text-5xl
        font-extrabold uppercase tracking-wide mb-4
        opacity-0 animate-fadeUp
      "
    >
      Build Your Future With Us
    </h1>

    <p
      className="
        hero-sub text-white
        text-sm sm:text-base md:text-lg lg:text-xl
        font-medium max-w-2xl mb-6
        opacity-0 animate-fadeUp delay-200
      "
    >
      Press Here to view Resume. This is a quick mock up design of the ABOVE ALL PERSONNEL website.
    </p>

    <a href="/pdf/Resume.pdf" target="_blank" rel="noopener noreferrer">
  <button
    className="
      hero-btn bg-white text-[#015A9C] font-extrabold uppercase tracking-wide
      px-6 py-2 sm:px-8 sm:py-3 md:px-10 md:py-4
      rounded-md shadow-lg hover:bg-gray-100 transition
      opacity-0 animate-fadeUp delay-400
    "
  >
    My Resume
  </button>
</a>

  </div>
</section>



      {/* STAFFING  */}
      <section className="w-full bg-white pt-10 px-5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* image */}
          <div>
            <img
              src="/images/staffing.png"
              alt="Staffing"
              className="rounded-xl shadow-xl w-full object-cover"
            />
          </div>

          {/* text */}
          <div>
            <h2 className="text-[#015A9C] text-5xl font-extrabold uppercase tracking-wide mb-6">
              Staff Employment  
              <span className="block text-gray-800">Made Simpler & Efficient</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              ABOVE ALL PERSONNEL is a WBE/DBE-certified, full-service staffing company offering
              temporary, temp-to-hire, and direct hire placement services. We specialize in
              connecting employers with skilled professionals across accounting, clerical,
              customer service, call center, medical billing, shipping/receiving, and general
              office roles.
            </p>

            <button className="bg-[#015A9C] text-white font-bold uppercase tracking-wide px-10 py-4 rounded-md shadow-lg hover:bg-[#014a82] transition">
              Learn More
            </button>
          </div>

        </div>
      </section>

      <section>
        <Cards/>
      </section>
<section className="w-full py-20 px-4 bg-gradient-to-b from-[#8B1E2D] to-[#e7425d] relative">

  {/* Diagonal top edge */}
  <div className="absolute top-0 left-0 w-full h-10 bg-[#015A9C] -skew-y-2 origin-top"></div>

  <div className="relative bg-white rounded-2xl shadow-2xl p-8 max-w-5xl w-full mx-auto
                  border border-[#015A9C]/20 backdrop-blur-sm
                  animate-fadeUpSmall">

    <h2 className="text-3xl font-extrabold text-[#015A9C] mb-2 text-center tracking-wide">
      Visit Us
    </h2>

    <p className="text-center text-gray-600 mb-6 text-lg">
      2228 S Big Bend Blvd, St. Louis, MO 63117
    </p>

    <iframe
      className="w-full h-[350px] rounded-xl shadow-lg border border-gray-300"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.373927651736!2d-90.326889!3d38.622557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87d8c9e5b0e0b0f7%3A0x7f3f3c2b8d2e0d0!2s2228%20S%20Big%20Bend%20Blvd%2C%20St.%20Louis%2C%20MO%2063117!5e0!3m2!1sen!2sus!4v1714500000000"
    ></iframe>
  </div>
</section>

<footer className="bg-[#015A9C] text-white pt-12  pb-6 px-6 ">

  {/* Top Section */}
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">


    <div>
      <h3 className="text-2xl font-extrabold mb-4 tracking-wide">
        ABOVE ALL PERSONNEL
      </h3>

      <p className="text-white/90 mb-3">
        2228 S Big Bend Blvd<br />
        St. Louis, MO 63117
      </p>

      <p className="text-white/90">📞 (314) 781-6008</p>
      <p className="text-white/90">📞 (573) 616-9905</p>
      <p className="text-white/90 mt-2">✉️ team@aboveallpersonnel.com</p>

      <p className="text-white/80 mt-4">
        Monday–Friday: 8:00 AM – 5:00 PM
      </p>
    </div>

  
    <div>
      <h4 className="text-xl font-bold mb-4">Quick Links</h4>
      <ul className="space-y-2 text-white/90">
        <li>Home</li>
        <li>Employers</li>
        <li>Resume</li>
  
        <li>Online Application</li>
        <li>Contact Us</li>
      </ul>
    </div>

   
    <div>
      <h4 className="text-xl font-bold mb-4">Find Us</h4>
      <iframe
        className="w-full h-[180px] rounded-lg shadow-md border border-white/20"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.373927651736!2d-90.326889!3d38.622557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87d8c9e5b0e0b0f7%3A0x7f3f3c2b8d2e0d0!2s2228%20S%20Big%20Bend%20Blvd%2C%20St.%20Louis%2C%20MO%2063117!5e0!3m2!1sen!2sus!4v1714500000000"
      ></iframe>
    </div>

  </div>

  {/* Bottom Bar */}


</footer>
  <div className=" border-t bg-black border-white/20 text-center text-white/80 text-sm">
    © {new Date().getFullYear()} ABOVE ALL PERSONNEL. All Rights Reserved.
  </div>



    </div>
  );
}
