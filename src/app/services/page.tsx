import Link from "next/link";
import {
  SparklesIcon,
  ShieldCheckIcon,
  EyeIcon,
  ScissorsIcon,
  BeakerIcon,
  UserGroupIcon
} from "@heroicons/react/24/outline";

export default function Services() {
  const serviceCategories = [
    {
      title: "Surgical Services",
      description: "Advanced surgical procedures for complex eye conditions",
      services: [
        {
          name: "Cataracts",
          description: "Premium cataract surgery with advanced intraocular lenses",
          slug: "cataracts",
          icon: "sparkles"
        },
        {
          name: "Eyelid Surgery",
          description: "Blepharoplasty, ptosis repair, and reconstructive procedures",
          slug: "eyelid-surgery",
          icon: "✂️"
        }
      ]
    },
    {
      title: "Medical Services",
      description: "Comprehensive medical treatment for eye diseases and conditions",
      services: [
        {
          name: "Glaucoma",
          description: "Advanced glaucoma management and treatment",
          slug: "glaucoma",
          icon: "⚕️"
        },
        {
          name: "Retina",
          description: "Specialized retinal care and treatment",
          slug: "retina",
          icon: "🔬"
        },
        {
          name: "Dry Eye Syndrome",
          description: "Comprehensive dry eye diagnosis and treatment",
          slug: "dry-eye",
          icon: "💧"
        }
      ]
    },
    {
      title: "General Eye Care",
      description: "Routine eye examinations and preventive care",
      services: [
        {
          name: "General Eye Care",
          description: "Comprehensive eye examinations and vision care",
          slug: "general-eye-care",
          icon: "👁️"
        }
      ]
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
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive ophthalmic care covering surgical, medical, and diagnostic services.
              From routine eye examinations to complex surgical procedures, we provide expert care
              for all your eye health needs.
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {serviceCategories.map((category, categoryIndex) => (
              <div key={category.title}>
                <div className="text-center mb-12">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{category.title}</h2>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">{category.description}</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {category.services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
                    >
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        {service.icon === "sparkles" && <SparklesIcon className="h-8 w-8 text-blue-600" />}
                        {service.icon === "✂️" && <ScissorsIcon className="h-8 w-8 text-indigo-600" />}
                        {service.icon === "⚕️" && <ShieldCheckIcon className="h-8 w-8 text-teal-600" />}
                        {service.icon === "🔬" && <EyeIcon className="h-8 w-8 text-purple-600" />}
                        {service.icon === "💧" && <BeakerIcon className="h-8 w-8 text-cyan-600" />}
                        {service.icon === "👁️" && <EyeIcon className="h-8 w-8 text-green-600" />}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                      <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                        Learn More
                        <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Advanced Technology & Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art equipment and techniques for optimal patient outcomes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <EyeIcon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Latest Technology</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced diagnostic equipment including OCT imaging, laser systems, and microsurgical instruments.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserGroupIcon className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Expert Surgeons</h3>
              <p className="text-gray-600 leading-relaxed">
                Board-certified ophthalmologists with specialized training in advanced surgical techniques.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="h-8 w-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Fast Recovery</h3>
              <p className="text-gray-600 leading-relaxed">
                Minimally invasive procedures and advanced techniques for quicker recovery times and better outcomes.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheckIcon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Comprehensive Care</h3>
              <p className="text-gray-600 leading-relaxed">
                From diagnosis to treatment and follow-up care, we provide complete ophthalmic services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need Expert Eye Care?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Our comprehensive range of services ensures you receive the right treatment for your specific eye health needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book Consultation
            </Link>
            <Link
              href="tel:+6493076565"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Call +64 9 307 6565
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
