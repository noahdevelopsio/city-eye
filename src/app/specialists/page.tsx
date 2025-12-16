import Image from "next/image";
import Link from "next/link";

export default function Specialists() {
  const specialists = [
    {
      id: "bennett",
      name: "Dr Sonya Bennett",
      credentials: "MB ChB, Dip Obst, FRANZCO",
      title: "Ophthalmologist, Cataract Surgeon",
      specialties: ["Cataract Surgery", "Ophthalmic Plastic Surgery"],
      image: "https://fl-cityeye-media.s3.amazonaws.com/uploads/2025/02/Bennett_HeadShoulders_Clearcut_Nov24.png",
      bio: "Dr Bennett specializes in cataract surgery and ophthalmic plastic surgery. With extensive experience in advanced eye care procedures, she is committed to providing personalized treatment plans that optimize visual outcomes for her patients.",
      locations: ["Auckland City", "Howick"]
    },
    {
      id: "hart",
      name: "Dr Richard Hart",
      credentials: "MBChB, FRANZCO",
      title: "Ophthalmologist, Glaucoma Specialist",
      specialties: ["Glaucoma Management", "Comprehensive Ophthalmology"],
      image: "https://fl-cityeye-media.s3.amazonaws.com/uploads/2025/02/Bennett_HeadShoulders_Clearcut_Nov24-resized.png",
      bio: "Dr Hart is an expert in glaucoma management and comprehensive ophthalmic care. He takes a patient-centered approach, ensuring thorough monitoring and treatment tailored to each individual's needs.",
      locations: ["Auckland City", "Howick"]
    },
    {
      id: "desouza",
      name: "Dr Clairton Feitosa De Souza",
      credentials: "MD PhD CBO",
      title: "Vitreoretinal & Cataract Surgeon",
      specialties: ["Retinal Diseases", "Advanced Cataract Surgery"],
      image: "https://fl-cityeye-media.s3.amazonaws.com/uploads/2025/02/DeSouza_HeadShoulders_Clearcut_Nov24-resized.png",
      bio: "Dr De Souza specializes in retinal diseases and advanced cataract surgery. With international training and expertise, he provides comprehensive care for complex retinal conditions and performs advanced surgical procedures.",
      locations: ["Auckland City", "Howick"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-teal-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Meet Our Specialists
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Expert ophthalmologists dedicated to providing exceptional eye care with personalized
              attention and the latest medical advancements.
            </p>
          </div>
        </div>
      </section>

      {/* Specialists Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {specialists.map((specialist, index) => (
              <div key={specialist.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
              <Image
                src={`/images/${specialist.id === 'bennett' ? 'dr-bennett' : specialist.id === 'hart' ? 'dr-hart' : 'dr-desouza'}.png`}
                alt={specialist.name}
                width={400}
                height={400}
                className="rounded-2xl shadow-2xl object-cover w-full max-w-md mx-auto"
              />
                </div>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{specialist.name}</h2>
                    <p className="text-lg text-blue-600 font-medium mb-1">{specialist.credentials}</p>
                    <p className="text-xl text-gray-700">{specialist.title}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Areas of Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {specialist.specialties.map((specialty) => (
                        <span key={specialty} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed text-lg">{specialist.bio}</p>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Clinic Locations</h3>
                    <div className="flex flex-wrap gap-2">
                      {specialist.locations.map((location) => (
                        <span key={location} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-lg text-sm">
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/contact?specialist=${specialist.id}`}
                      className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                      Book with {specialist.name.split(' ')[1]}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Specialists */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Specialists?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Board-certified ophthalmologists with decades of combined experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Qualifications</h3>
              <p className="text-gray-600 leading-relaxed">
                All our specialists hold advanced qualifications including FRANZCO membership,
                MD/PhD degrees, and specialized training from leading institutions worldwide.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Research & Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Our specialists actively participate in clinical research and stay current with
                the latest advancements in ophthalmic technology and treatment methods.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2a3 3 0 01-3 3h-4a3 3 0 01-3-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9a1 1 0 000 2v3a1 1 0 001 1h1m8-4a2 2 0 012 2v1a2 2 0 01-2 2h-3m0-5v7m0 0l4 4m-4-4l4-4m-8 4V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Patient Partnership</h3>
              <p className="text-gray-600 leading-relaxed">
                We believe in working collaboratively with our patients, ensuring they are fully
                informed and involved in their treatment decisions and care plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Meet Your Specialist?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Our experienced ophthalmologists are here to provide you with personalized, expert eye care.
            Contact us today to schedule your consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book an Appointment
            </Link>
            <Link
              href="tel:+6493076565"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Call Now: +64 9 307 6565
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
