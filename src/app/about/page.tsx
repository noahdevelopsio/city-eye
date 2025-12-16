import Image from "next/image";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-teal-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              About City Eye Specialists
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Auckland's premier ophthalmology practice, dedicated to providing exceptional eye care
              with personalized attention and cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  City Eye Specialists was founded with a vision to provide Auckland with world-class
                  ophthalmology care that combines clinical excellence with genuine compassion. Our
                  practice has grown from a small clinic to Auckland's most trusted eye care center.
                </p>
                <p>
                  Since our establishment, we have been committed to staying at the forefront of
                  ophthalmic technology and techniques, ensuring our patients receive the most
                  advanced and effective treatments available.
                </p>
                <p>
                  Our team of board-certified ophthalmologists brings decades of combined experience,
                  specializing in comprehensive eye care from routine examinations to complex surgical
                  procedures.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/clinic-1.jpg"
                alt="City Eye Specialists clinic"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Philosophy</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Patient-centered care with uncompromising clinical excellence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Individualized Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Every patient is unique. We tailor our approach to meet your specific needs,
                lifestyle, and health goals, ensuring the best possible outcomes.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-12 w-12 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Technology</h3>
              <p className="text-gray-600 leading-relaxed">
                We invest in the latest diagnostic equipment and surgical technologies to provide
                our patients with the most effective and safest treatments available.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2a3 3 0 01-3 3h-4a3 3 0 01-3-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9a1 1 0 000 2v3a1 1 0 001 1h1m8-4a2 2 0 012 2v1a2 2 0 01-2 2h-3m0-5v7m0 0l4 4m-4-4l4-4m-8 4V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Collaborative Approach</h3>
              <p className="text-gray-600 leading-relaxed">
                We work closely with GPs, optometrists, and other healthcare providers to ensure
                comprehensive, coordinated care for our patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Expertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/images/clinic-2.jpg"
                alt="Advanced ophthalmic technology"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Technology & Expertise</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Our practice is equipped with state-of-the-art diagnostic and surgical equipment,
                  including advanced OCT imaging, laser systems, and microsurgical instruments.
                  This technology enables us to provide accurate diagnoses and perform complex
                  procedures with precision.
                </p>
                <p>
                  Our consulting rooms in the City, Howick, and Ormiston have provision for minor
                  surgery, including laser surgery and selected eyelid operations. Other procedures
                  are performed at Oasis Surgical (Remuera) and City Eye Ormiston (Botany), ensuring
                  our patients receive comprehensive care in accessible locations.
                </p>
                <p>
                  All our facilities are wheelchair accessible and designed to accommodate patients
                  with mobility challenges, reflecting our commitment to inclusive healthcare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment to Excellence */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Our Commitment to Excellence</h2>
          <p className="text-xl mb-8 text-blue-100 leading-relaxed">
            At City Eye Specialists, excellence is not just a goal—it's our standard. We are committed
            to providing the highest quality ophthalmic care in Auckland, combining clinical expertise
            with genuine compassion for every patient we serve.
          </p>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">Continuous Learning</h3>
              <p className="text-blue-100">
                Our team regularly participates in international conferences and training programs
                to stay current with the latest advancements in ophthalmology.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">Quality Assurance</h3>
              <p className="text-blue-100">
                We maintain rigorous quality assurance protocols and participate in national
                benchmarking programs to ensure optimal patient outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
