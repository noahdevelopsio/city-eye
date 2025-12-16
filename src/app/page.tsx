import Link from "next/link";
import Image from "next/image";
import {
  SparklesIcon,
  ShieldCheckIcon,
  EyeIcon,
  ScissorsIcon,
  BeakerIcon,
  HeartIcon,
  TrophyIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
  MapPinIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 to-blue-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-teal-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Advanced Eye Care
                <span className="block text-blue-600">Worldwide Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
                City Eye Specialists provides world-class ophthalmic care with convenient locations
                in Auckland and Port Harcourt. Our experienced specialists offer comprehensive eye care
                services using modern techniques and state-of-the-art equipment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Book an Appointment
                </Link>
                <Link
                  href="/referrals"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
                >
                  Refer a Patient
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/hero.jpg"
                alt="Ophthalmic care and eye surgery"
                width={500}
                height={500}
                className="rounded-2xl shadow-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive ophthalmic care covering surgical, medical, and diagnostic services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/services/cataracts" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                  <SparklesIcon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Cataracts</h3>
                <p className="text-gray-600 leading-relaxed">Advanced cataract surgery with premium intraocular lens options for optimal vision restoration.</p>
              </div>
            </Link>

            <Link href="/services/glaucoma" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-teal-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-200 transition-colors duration-300">
                  <ShieldCheckIcon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Glaucoma</h3>
                <p className="text-gray-600 leading-relaxed">Comprehensive glaucoma management with advanced diagnostic and treatment technologies.</p>
              </div>
            </Link>

            <Link href="/services/retina" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-200 transition-colors duration-300">
                  <EyeIcon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Retina</h3>
                <p className="text-gray-600 leading-relaxed">Specialized retinal care including diabetic retinopathy, macular degeneration, and retinal surgery.</p>
              </div>
            </Link>

            <Link href="/services/eyelid-surgery" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-200 transition-colors duration-300">
                  <ScissorsIcon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Eyelid Surgery</h3>
                <p className="text-gray-600 leading-relaxed">Blepharoplasty, ptosis repair, and reconstructive eyelid surgery for functional and cosmetic concerns.</p>
              </div>
            </Link>

            <Link href="/services/dry-eye" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-cyan-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-cyan-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-200 transition-colors duration-300">
                  <BeakerIcon className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Dry Eye Syndrome</h3>
                <p className="text-gray-600 leading-relaxed">Advanced diagnosis and treatment for dry eye disease, including the latest therapeutic options.</p>
              </div>
            </Link>

            <Link href="/services/general-eye-care" className="group">
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-200 transition-colors duration-300">
                  <EyeIcon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">General Eye Care</h3>
                <p className="text-gray-600 leading-relaxed">Comprehensive eye examinations, vision testing, and management of common eye conditions.</p>
              </div>
            </Link>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View All Services
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose City Specialist Eye Clinic & Surgery?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Port Harcourt's leading eye care center with 5-star Google reviews and 24/7 emergency services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Clinical Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                Board-certified ophthalmologists with decades of combined experience, using state-of-the-art technology for optimal patient outcomes.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <HeartIcon className="h-10 w-10 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Patient-Centered Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Individualized treatment plans tailored to each patient's unique needs, with compassionate care in a supportive environment.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <WrenchScrewdriverIcon className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Technology</h3>
              <p className="text-gray-600 leading-relaxed">
                Latest diagnostic equipment and surgical techniques, including minimally invasive procedures for faster recovery times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specialists Preview */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Specialists</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert ophthalmologists dedicated to providing exceptional eye care with personalized attention
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <Image
                src="/images/dr-bennett.png"
                alt="Dr Sonya Bennett - Ophthalmologist"
                width={96}
                height={96}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr Sonya Bennett</h3>
              <p className="text-blue-600 font-medium mb-3">Ophthalmologist, Cataract Surgeon</p>
              <p className="text-gray-600 text-sm leading-relaxed">MB ChB, Dip Obst, FRANZCO - Specializes in cataract surgery and ophthalmic plastic surgery with extensive experience.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <Image
                src="/images/dr-hart.png"
                alt="Dr Richard Hart - Ophthalmologist"
                width={96}
                height={96}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-teal-100"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr Richard Hart</h3>
              <p className="text-teal-600 font-medium mb-3">Ophthalmologist, Glaucoma Specialist</p>
              <p className="text-gray-600 text-sm leading-relaxed">MBChB, FRANZCO - Expert in glaucoma management and comprehensive ophthalmic care with a patient-centered approach.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <Image
                src="/images/dr-desouza.png"
                alt="Dr Clairton Feitosa De Souza - Ophthalmologist"
                width={96}
                height={96}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-purple-100"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Dr Clairton Feitosa De Souza</h3>
              <p className="text-purple-600 font-medium mb-3">Vitreoretinal & Cataract Surgeon</p>
              <p className="text-gray-600 text-sm leading-relaxed">MD PhD CBO - Specialist in retinal diseases and advanced cataract surgery with international training.</p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/specialists"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Meet All Our Specialists
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Trusted by Port Harcourt community for exceptional eye care with 5-star Google reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "Exceptional care at City Specialist Eye Clinic. The 24/7 emergency service saved my vision during a critical time. Highly recommend their expertise!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Emeka Johnson</p>
                  <p className="text-gray-600 text-sm">Port Harcourt</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "Dr Bennett's cataract surgery gave me back my independence. The staff at Auckland City clinic were amazing and the follow-up care was excellent."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-4">
                  <svg className="h-6 w-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Sarah Thompson</p>
                  <p className="text-gray-600 text-sm">Auckland</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-700 italic mb-4 leading-relaxed">
                "The glaucoma treatment at Howick clinic is top-notch. Dr Hart's expertise and the advanced technology made all the difference in managing my condition."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Michael Chen</p>
                  <p className="text-gray-600 text-sm">Howick</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-600 mb-8">Trusted by leading healthcare providers across Auckland and Port Harcourt</p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-80">
              <Image
                src="/images/southern-cross.jpg"
                alt="Southern Cross Affiliated Provider"
                width={200}
                height={60}
                className="h-12 w-auto object-contain"
              />
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border">
                <span className="text-gray-700 font-medium">Registered Specialists</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border">
                <span className="text-gray-700 font-medium">RANZCO Members</span>
              </div>
              <div className="bg-white px-6 py-3 rounded-lg shadow-sm border">
                <span className="text-gray-700 font-medium">24/7 Emergency Care</span>
              </div>
              <Image
                src="/images/oasis-surgical.jpg"
                alt="Oasis Surgical"
                width={120}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Locations & Contact Summary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Visit Us</h2>
            <p className="text-xl text-gray-600">Convenient locations across Auckland and Port Harcourt for your eye care needs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <MapPinIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Auckland City</h3>
                  <p className="text-blue-600 font-medium">Central Auckland Location</p>
                </div>
              </div>
              <div className="space-y-2 text-gray-600">
                <p>Level 6, 82 Symonds Street</p>
                <p>Auckland City 1010</p>
                <p>New Zealand</p>
                <div className="flex items-center mt-4">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6493076565" className="text-blue-600 hover:text-blue-800 font-medium">+64 9 307 6565</a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mr-4">
                  <MapPinIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Howick / Ormiston</h3>
                  <p className="text-teal-600 font-medium">East Auckland Location</p>
                </div>
              </div>
              <div className="space-y-2 text-gray-600">
                <p>2/10 Wellington Street, Howick</p>
                <p>211 Ormiston Road, Flat Bush</p>
                <p>Auckland 2014 / 2019</p>
                <div className="flex items-center mt-4">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6495344079" className="text-teal-600 hover:text-teal-800 font-medium">+64 9 534 4079</a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-8 shadow-lg md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                  <MapPinIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">City Specialist Eye Clinic & Surgery</h3>
                  <p className="text-green-600 font-medium">Amadi, Port Harcourt - Open 24 Hours</p>
                </div>
              </div>
              <div className="space-y-2 text-gray-600">
                <p>Plot 133 LNG Road, Amadi-Ama Road</p>
                <p>Nkpogu, Amadi, Port Harcourt</p>
                <p>Rivers State, Nigeria</p>
                <div className="flex items-center mt-4">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+2348054920595" className="text-green-600 hover:text-green-800 font-medium">+234 805 492 0595</a>
                </div>
                <div className="flex items-center mt-2">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-green-600 font-medium">Open 24 Hours - Emergency Services Available</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View Full Contact Details
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Experience Exceptional Eye Care?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Book your consultation today and discover why patients trust City Eye Specialists for exceptional ophthalmic care across Auckland and Port Harcourt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book an Appointment
            </Link>
            <Link
              href="tel:+2348054920595"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Call Port Harcourt: +234 805 492 0595
            </Link>
            <Link
              href="tel:+6493076565"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Call Auckland: +64 9 307 6565
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
