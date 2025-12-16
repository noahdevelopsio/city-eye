"use client";

import { useState } from "react";

export default function Referrals() {
  const [referralForm, setReferralForm] = useState({
    referrerType: "",
    referrerName: "",
    referrerPractice: "",
    referrerEmail: "",
    referrerPhone: "",
    patientName: "",
    patientDOB: "",
    patientPhone: "",
    patientEmail: "",
    urgency: "",
    clinicalDetails: "",
    preferredClinic: "",
    preferredSpecialist: "",
    additionalNotes: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle referral submission
    console.log("Referral submitted:", referralForm);
    alert("Thank you for the referral. We'll process it and contact the patient within 24-48 hours.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setReferralForm({
      ...referralForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-teal-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Professional Referrals
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Streamlined referral process for GPs and optometrists. Fast-track your patients
              to specialist ophthalmic care with our secure online referral system.
            </p>
          </div>
        </div>
      </section>

      {/* Referral Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">How the Referral Process Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, secure, and efficient - get your patients the specialist care they need
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Submit Referral</h3>
              <p className="text-gray-600">Complete our secure online referral form with patient details and clinical information.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-teal-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Review & Triage</h3>
              <p className="text-gray-600">Our specialists review the referral within 24-48 hours and determine the appropriate care pathway.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Patient Contact</h3>
              <p className="text-gray-600">We contact your patient directly to schedule their appointment at their preferred location.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Follow-up</h3>
              <p className="text-gray-600">We provide you with a comprehensive report and maintain open communication throughout treatment.</p>
            </div>
          </div>

          {/* Benefits for Referrers */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Benefits for Referring Practitioners</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Fast-track Access</h4>
                  <p className="text-gray-600 text-sm">Priority appointments for urgent cases</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Comprehensive Reports</h4>
                  <p className="text-gray-600 text-sm">Detailed treatment reports and outcomes</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Multidisciplinary Care</h4>
                  <p className="text-gray-600 text-sm">Access to full range of ophthalmic specialists</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Latest Technology</h4>
                  <p className="text-gray-600 text-sm">State-of-the-art diagnostic and surgical equipment</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Convenient Locations</h4>
                  <p className="text-gray-600 text-sm">Multiple clinics across Auckland</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-blue-600 text-xl">✓</span>
                <div>
                  <h4 className="font-semibold text-gray-900">Ongoing Communication</h4>
                  <p className="text-gray-600 text-sm">Regular updates and easy follow-up</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Submit a Referral</h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Referrer Information */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Referring Practitioner Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      I am a *
                    </label>
                    <select
                      name="referrerType"
                      value={referralForm.referrerType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select your profession</option>
                      <option value="gp">General Practitioner (GP)</option>
                      <option value="optometrist">Optometrist</option>
                      <option value="ophthalmologist">Ophthalmologist</option>
                      <option value="other">Other Healthcare Professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="referrerName"
                      value={referralForm.referrerName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Dr. John Smith"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Practice/Clinic Name *
                    </label>
                    <input
                      type="text"
                      name="referrerPractice"
                      value={referralForm.referrerPractice}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Your Practice Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Email *
                    </label>
                    <input
                      type="email"
                      name="referrerEmail"
                      value={referralForm.referrerEmail}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    name="referrerPhone"
                    value={referralForm.referrerPhone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+64 9 XXX XXXX"
                  />
                </div>
              </div>

              {/* Patient Information */}
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Patient Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      name="patientName"
                      value={referralForm.patientName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Patient's full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="patientDOB"
                      value={referralForm.patientDOB}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Phone
                    </label>
                    <input
                      type="tel"
                      name="patientPhone"
                      value={referralForm.patientPhone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+64 9 XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Email
                    </label>
                    <input
                      type="email"
                      name="patientEmail"
                      value={referralForm.patientEmail}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="patient@email.com"
                    />
                  </div>
                </div>
              </div>

              {/* Clinical Details */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Clinical Information</h3>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Urgency Level *
                    </label>
                    <select
                      name="urgency"
                      value={referralForm.urgency}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select urgency</option>
                      <option value="routine">Routine (within 4-6 weeks)</option>
                      <option value="urgent">Urgent (within 1-2 weeks)</option>
                      <option value="emergency">Emergency (within 24-48 hours)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Clinic
                    </label>
                    <select
                      name="preferredClinic"
                      value={referralForm.preferredClinic}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">No preference</option>
                      <option value="auckland-city">Auckland City</option>
                      <option value="howick-ormiston">Howick / Ormiston</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Clinical Details & Reason for Referral *
                  </label>
                  <textarea
                    name="clinicalDetails"
                    value={referralForm.clinicalDetails}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Please provide relevant clinical history, current symptoms, examination findings, and reason for specialist referral..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="additionalNotes"
                    value={referralForm.additionalNotes}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Any additional information, test results, or special considerations..."
                  />
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Data Privacy & Security</h4>
                <p className="text-blue-800 text-sm">
                  This referral form is secure and compliant with New Zealand privacy laws (Privacy Act 2020).
                  Patient information is treated confidentially and used solely for the purpose of providing medical care.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Submit Referral
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Need Help with Referrals?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Our referral coordinators are here to assist you with any questions or support you need.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Auckland City Clinic</h3>
              <div className="space-y-2 text-gray-600">
                <p className="flex items-center">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6493076565" className="text-blue-600 hover:text-blue-800">+64 9 307 6565</a>
                </p>
                <p className="flex items-center">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@cityeye.co.nz" className="text-blue-600 hover:text-blue-800">info@cityeye.co.nz</a>
                </p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Howick Clinic</h3>
              <div className="space-y-2 text-gray-600">
                <p className="flex items-center">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+6495344079" className="text-blue-600 hover:text-blue-800">+64 9 534 4079</a>
                </p>
                <p className="flex items-center">
                  <svg className="h-4 w-4 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:howick@cityeye.co.nz" className="text-blue-600 hover:text-blue-800">howick@cityeye.co.nz</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
