import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ArticleData {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string[];
    }[];
    conclusion: string;
  };
  author: {
    name: string;
    credentials: string;
    image: string;
  };
  tags: string[];
}

// Mock data for articles - in a real app, this would come from a CMS or database
const articlesData: Record<string, ArticleData> = {
  "1": {
    id: 1,
    title: "Advances in Cataract Surgery: What Patients Should Know",
    excerpt: "Learn about the latest developments in cataract surgery techniques and intraocular lens options available at City Eye Specialists.",
    date: "December 15, 2024",
    category: "Patient Education",
    readTime: "5 min read",
    image: "/images/clinic-1.jpg",
    content: {
      introduction: "Cataract surgery has evolved significantly over the past decade, with new techniques and intraocular lens (IOL) options providing patients with better visual outcomes than ever before. At City Eye Specialists, we stay at the forefront of these advancements to ensure our patients receive the most appropriate treatment for their individual needs.",
      sections: [
        {
          title: "Modern Surgical Techniques",
          content: [
            "Traditional cataract surgery involved a larger incision and stitches, requiring extended recovery time. Modern techniques use micro-incisions (2.2mm or smaller) that are self-sealing, eliminating the need for stitches and allowing for faster healing.",
            "Phacoemulsification, the most common modern technique, uses ultrasound energy to break up the cataract, which is then gently removed through the micro-incision. This approach minimizes trauma to the eye and promotes quicker visual recovery."
          ]
        },
        {
          title: "Intraocular Lens Options",
          content: [
            "The choice of intraocular lens can significantly impact postoperative visual outcomes. Modern IOL options include:",
            "• Monofocal IOLs: Provide clear vision at one distance (typically far vision)",
            "• Multifocal IOLs: Reduce or eliminate the need for reading glasses",
            "• Toric IOLs: Correct astigmatism along with cataracts",
            "• Extended depth of focus IOLs: Provide a continuous range of vision"
          ]
        },
        {
          title: "Recovery and Expectations",
          content: [
            "Most patients experience improved vision within the first 24-48 hours after surgery. Full visual stabilization typically occurs within 4-6 weeks. Modern techniques allow many patients to return to normal activities within a few days.",
            "While cataract surgery has a high success rate, individual results can vary based on factors such as the severity of the cataract, overall eye health, and the chosen IOL type."
          ]
        },
        {
          title: "When to Consider Surgery",
          content: [
            "The decision to undergo cataract surgery is based on how much the cataracts are affecting your daily activities. Common indicators include:",
            "• Difficulty with night driving or reading",
            "• Reduced color perception",
            "• Increased sensitivity to glare",
            "• Frequent changes in eyeglass prescriptions"
          ]
        }
      ],
      conclusion: "Advances in cataract surgery continue to improve outcomes and patient satisfaction. At City Eye Specialists, we take the time to understand each patient's unique visual needs and lifestyle to recommend the most appropriate treatment approach. If you're experiencing cataract symptoms, we encourage you to schedule a consultation to discuss your options."
    },
    author: {
      name: "Dr Sonya Bennett",
      credentials: "MB ChB, Dip Obst, FRANZCO",
      image: "/images/dr-bennett.png"
    },
    tags: ["Cataract Surgery", "IOL", "Eye Surgery", "Vision Correction"]
  },
  "2": {
    id: 2,
    title: "Glaucoma Awareness: Early Detection Saves Sight",
    excerpt: "Understanding the importance of regular eye pressure monitoring and early intervention in glaucoma management.",
    date: "December 10, 2024",
    category: "Eye Health",
    readTime: "4 min read",
    image: "/images/clinic-2.jpg",
    content: {
      introduction: "Glaucoma is often called the 'silent thief of sight' because it typically develops gradually without noticeable symptoms until significant vision loss has occurred. Early detection and treatment are crucial for preserving vision. Regular eye examinations play a vital role in identifying glaucoma before it causes irreversible damage.",
      sections: [
        {
          title: "Understanding Glaucoma",
          content: [
            "Glaucoma refers to a group of eye conditions that damage the optic nerve, usually due to increased pressure within the eye. The optic nerve is responsible for transmitting visual information from the eye to the brain. When damaged, this can lead to permanent vision loss.",
            "The most common type, open-angle glaucoma, develops slowly and painlessly. Angle-closure glaucoma, while less common, can cause sudden, severe symptoms and requires immediate medical attention."
          ]
        },
        {
          title: "Risk Factors",
          content: [
            "Several factors can increase your risk of developing glaucoma:",
            "• Age over 60 (though it can occur at any age)",
            "• Family history of glaucoma",
            "• High eye pressure (ocular hypertension)",
            "• Thin corneas",
            "• Certain medical conditions (diabetes, high blood pressure)",
            "• Prolonged corticosteroid use",
            "• Previous eye injury or surgery"
          ]
        },
        {
          title: "Importance of Early Detection",
          content: [
            "Regular comprehensive eye examinations are essential for early glaucoma detection. These typically include:",
            "• Measurement of intraocular pressure",
            "• Examination of the optic nerve",
            "• Visual field testing",
            "• Assessment of corneal thickness",
            "• Gonioscopy to evaluate the drainage angle"
          ]
        },
        {
          title: "Treatment Options",
          content: [
            "While glaucoma cannot be cured, it can usually be controlled with appropriate treatment:",
            "• Eye drops to lower intraocular pressure",
            "• Oral medications (less commonly used)",
            "• Laser therapy (trabeculoplasty)",
            "• Surgical procedures when medication is insufficient",
            "Regular monitoring and adherence to treatment are essential for successful management."
          ]
        }
      ],
      conclusion: "Glaucoma awareness and early detection are key to preventing vision loss. We recommend regular eye examinations, especially if you have risk factors for glaucoma. At City Eye Specialists, our comprehensive glaucoma management approach ensures optimal outcomes for our patients."
    },
    author: {
      name: "Dr Richard Hart",
      credentials: "MBChB, FRANZCO",
      image: "/images/dr-hart.png"
    },
    tags: ["Glaucoma", "Eye Health", "Prevention", "Early Detection"]
  },
  "3": {
    id: 3,
    title: "Dry Eye Syndrome: Causes, Symptoms, and Treatment Options",
    excerpt: "Comprehensive guide to understanding dry eye disease and the advanced treatment options available.",
    date: "December 5, 2024",
    category: "Conditions",
    readTime: "6 min read",
    image: "/images/clinic-3.jpg",
    content: {
      introduction: "Dry eye syndrome is one of the most common eye conditions we treat at City Eye Specialists. Despite its name, dry eye is often characterized by insufficient tear quality rather than insufficient tear quantity. This chronic condition can significantly impact daily life, affecting work productivity, reading, and overall comfort.",
      sections: [
        {
          title: "What Causes Dry Eye?",
          content: [
            "Dry eye syndrome can result from multiple factors:",
            "• Decreased tear production due to aging or medical conditions",
            "• Poor tear quality (insufficient oil component)",
            "• Environmental factors (dry air, wind, smoke)",
            "• Medications (antihistamines, decongestants, antidepressants)",
            "• Medical conditions (rheumatoid arthritis, Sjögren's syndrome)",
            "• Prolonged screen time and reduced blinking",
            "• Contact lens wear",
            "• Previous eye surgery"
          ]
        },
        {
          title: "Recognizing Symptoms",
          content: [
            "Dry eye symptoms can vary in severity and may include:",
            "• Burning or stinging sensation",
            "• Itchy or irritated eyes",
            "• Redness and inflammation",
            "• Blurred or fluctuating vision",
            "• Sensitivity to light",
            "• Excessive tearing (reflex response)",
            "• Foreign body sensation",
            "• Difficulty wearing contact lenses"
          ]
        },
        {
          title: "Diagnostic Process",
          content: [
            "Proper diagnosis is essential for effective treatment. Our comprehensive evaluation includes:",
            "• Detailed symptom history and questionnaire",
            "• Tear film assessment and break-up time measurement",
            "• Schirmer test for tear production",
            "• Corneal staining to evaluate surface damage",
            "• Meibomian gland evaluation",
            "• Lid margin assessment"
          ]
        },
        {
          title: "Treatment Approaches",
          content: [
            "Treatment is tailored to the underlying cause and severity:",
            "• Artificial tears and lubricating eye drops",
            "• Anti-inflammatory medications",
            "• Punctal plugs to conserve tears",
            "• Warm compresses and lid hygiene",
            "• Omega-3 fatty acid supplements",
            "• Intense pulsed light therapy",
            "• Autologous serum eye drops for severe cases"
          ]
        }
      ],
      conclusion: "Dry eye syndrome is a manageable condition with appropriate diagnosis and treatment. If you're experiencing persistent eye discomfort, we recommend scheduling a comprehensive eye examination. Our specialists will develop a personalized treatment plan to restore comfort and maintain healthy vision."
    },
    author: {
      name: "Dr Clairton Feitosa De Souza",
      credentials: "MD PhD CBO",
      image: "/images/dr-desouza.png"
    },
    tags: ["Dry Eye", "Eye Conditions", "Treatment", "Eye Comfort"]
  },
  "4": {
    id: 4,
    title: "Macular Degeneration: New Treatment Breakthroughs",
    excerpt: "Exciting developments in macular degeneration treatment and what they mean for patients.",
    date: "November 28, 2024",
    category: "Research",
    readTime: "7 min read",
    image: "/images/hero.jpg",
    content: {
      introduction: "Age-related macular degeneration (AMD) is a leading cause of vision loss in older adults. Recent breakthroughs in treatment options offer new hope for patients with this condition. At City Eye Specialists, we stay at the forefront of these developments to provide our patients with the most effective therapies available.",
      sections: [
        {
          title: "Understanding AMD",
          content: [
            "AMD affects the macula, the central part of the retina responsible for sharp, detailed vision. There are two main types:",
            "• Dry AMD: The more common form, characterized by the gradual breakdown of light-sensing cells in the macula",
            "• Wet AMD: Less common but more severe, involving abnormal blood vessel growth beneath the retina"
          ]
        },
        {
          title: "Traditional Treatments",
          content: [
            "For decades, treatment options were limited:",
            "• Anti-VEGF injections for wet AMD",
            "• Vitamin supplements (AREDS formula) for dry AMD",
            "• Laser photocoagulation (less commonly used today)",
            "While these treatments help many patients, they don't address the underlying disease process in dry AMD."
          ]
        },
        {
          title: "Emerging Therapies",
          content: [
            "Recent breakthroughs offer new hope:",
            "• Complement inhibitors targeting the immune system pathway involved in AMD",
            "• Gene therapies to address genetic factors",
            "• Stem cell therapies to regenerate damaged retinal cells",
            "• Advanced nutritional interventions beyond AREDS2",
            "• Photobiomodulation using low-level light therapy"
          ]
        },
        {
          title: "Lifestyle and Prevention",
          content: [
            "While we await widespread availability of new treatments, certain lifestyle measures can help:",
            "• Regular comprehensive eye examinations",
            "• Smoking cessation",
            "• Maintaining healthy blood pressure and cholesterol",
            "• Eating a diet rich in leafy greens and fish",
            "• Protecting eyes from UV light",
            "• Regular exercise and maintaining healthy weight"
          ]
        }
      ],
      conclusion: "The landscape of AMD treatment is rapidly evolving. While current treatments remain effective for managing the condition, emerging therapies offer hope for better outcomes in the future. Early detection through regular eye examinations remains the cornerstone of AMD management."
    },
    author: {
      name: "Dr Clairton Feitosa De Souza",
      credentials: "MD PhD CBO",
      image: "/images/dr-desouza.png"
    },
    tags: ["AMD", "Macular Degeneration", "Research", "Treatment"]
  },
  "5": {
    id: 5,
    title: "Children's Eye Health: What Parents Should Know",
    excerpt: "Important information for parents about children's vision development and when to seek specialist care.",
    date: "November 20, 2024",
    category: "Pediatric Care",
    readTime: "5 min read",
    image: "/images/clinic-4.jpg",
    content: {
      introduction: "Children's vision development is crucial for academic success, social development, and overall quality of life. Many vision problems in children go undetected because they may not recognize or communicate vision difficulties. Early detection and treatment are essential for optimal visual development.",
      sections: [
        {
          title: "Vision Development Milestones",
          content: [
            "Children's vision develops rapidly in the first few years:",
            "• Birth to 3 months: Focuses on faces and large objects",
            "• 3 to 6 months: Tracks moving objects and reaches for items",
            "• 6 to 12 months: Depth perception develops",
            "• 1 to 2 years: Vocabulary increases, visual learning accelerates",
            "• 2 to 5 years: Visual acuity approaches adult levels"
          ]
        },
        {
          title: "Common Childhood Vision Problems",
          content: [
            "Several conditions can affect children's vision:",
            "• Refractive errors (nearsightedness, farsightedness, astigmatism)",
            "• Amblyopia (lazy eye)",
            "• Strabismus (eye misalignment)",
            "• Convergence insufficiency",
            "• Color vision deficiencies",
            "• Pediatric cataracts or glaucoma (less common)"
          ]
        },
        {
          title: "Signs of Vision Problems",
          content: [
            "Watch for these warning signs:",
            "• Squinting or closing one eye",
            "• Frequent eye rubbing",
            "• Poor coordination or clumsiness",
            "• Difficulty with reading or schoolwork",
            "• Headaches or eye strain",
            "• Sitting too close to TV or books",
            "• Light sensitivity or excessive tearing"
          ]
        },
        {
          title: "Importance of Regular Eye Exams",
          content: [
            "Regular eye examinations are essential:",
            "• Infants: Before 6 months of age",
            "• Toddlers: 2-3 years old",
            "• Preschoolers: Before starting school",
            "• School-age children: Annually",
            "• Children with risk factors: More frequently as needed"
          ]
        },
        {
          title: "Treatment Options",
          content: [
            "Early intervention is key to successful treatment:",
            "• Glasses or contact lenses for refractive errors",
            "• Vision therapy for amblyopia and convergence issues",
            "• Surgery for severe strabismus or congenital conditions",
            "• Special educational support if needed",
            "• Regular monitoring and follow-up care"
          ]
        }
      ],
      conclusion: "Children's eye health is fundamental to their development and success. Parents play a crucial role in monitoring their children's vision and ensuring regular eye examinations. If you notice any signs of vision problems or if your child is due for an eye exam, don't hesitate to schedule an appointment with a pediatric ophthalmologist."
    },
    author: {
      name: "Dr Sonya Bennett",
      credentials: "MB ChB, Dip Obst, FRANZCO",
      image: "/images/dr-bennett.png"
    },
    tags: ["Children's Vision", "Pediatric Ophthalmology", "Eye Health", "Vision Development"]
  },
  "6": {
    id: 6,
    title: "Eyelid Surgery: Functional and Cosmetic Benefits",
    excerpt: "Understanding blepharoplasty and other eyelid procedures for both medical and aesthetic purposes.",
    date: "November 15, 2024",
    category: "Procedures",
    readTime: "6 min read",
    image: "/images/clinic-5.jpg",
    content: {
      introduction: "Eyelid surgery, or blepharoplasty, is one of the most common facial plastic surgery procedures. While often associated with cosmetic enhancement, eyelid surgery can also address significant functional issues that affect vision and quality of life. At City Eye Specialists, we perform both functional and cosmetic eyelid procedures with meticulous attention to detail.",
      sections: [
        {
          title: "Functional vs. Cosmetic Blepharoplasty",
          content: [
            "Eyelid surgery serves two primary purposes:",
            "• Functional blepharoplasty addresses medical conditions that interfere with vision",
            "• Cosmetic blepharoplasty enhances appearance and may have secondary functional benefits",
            "Many patients experience both functional and aesthetic improvements from a single procedure."
          ]
        },
        {
          title: "Functional Indications",
          content: [
            "Medical conditions that may require eyelid surgery:",
            "• Ptosis (drooping upper eyelid) affecting vision",
            "• Dermatochalasis (excess upper eyelid skin)",
            "• Entropion (eyelid turning inward)",
            "• Ectropion (eyelid turning outward)",
            "• Benign or malignant eyelid tumors",
            "• Thyroid eye disease complications",
            "• Trauma-related eyelid deformities"
          ]
        },
        {
          title: "Surgical Techniques",
          content: [
            "Modern eyelid surgery techniques include:",
            "• Upper blepharoplasty: Removal of excess skin and fat",
            "• Lower blepharoplasty: Addressing bags and wrinkles",
            "• Ptosis repair: Correcting drooping eyelids",
            "• Entropion/ectropion repair: Correcting eyelid position",
            "• Asian blepharoplasty: Creating or enhancing eyelid creases",
            "• Minimally invasive approaches using lasers and radiofrequency"
          ]
        },
        {
          title: "Recovery and Results",
          content: [
            "Recovery expectations vary by procedure:",
            "• Most procedures are performed under local anesthesia",
            "• Recovery typically 1-2 weeks with bruising and swelling",
            "• Return to work within 7-10 days for most patients",
            "• Final results visible after 4-6 weeks",
            "• Long-lasting results with proper care",
            "• Natural-looking outcomes when performed by experienced surgeons"
          ]
        },
        {
          title: "Risks and Considerations",
          content: [
            "While generally safe, eyelid surgery carries some risks:",
            "• Temporary blurred vision and dry eyes",
            "• Asymmetry (though rare with skilled surgeons)",
            "• Infection (minimized with proper care)",
            "• Scarring (usually well-concealed)",
            "• Need for revision surgery (uncommon)",
            "• Changes in eyelid sensation"
          ]
        }
      ],
      conclusion: "Eyelid surgery can significantly improve both vision and appearance, enhancing quality of life for many patients. Whether for functional or cosmetic purposes, the key to successful outcomes lies in choosing an experienced surgeon and having realistic expectations. We recommend a comprehensive consultation to discuss your goals and determine the most appropriate treatment approach."
    },
    author: {
      name: "Dr Sonya Bennett",
      credentials: "MB ChB, Dip Obst, FRANZCO",
      image: "/images/dr-bennett.png"
    },
    tags: ["Blepharoplasty", "Eyelid Surgery", "Cosmetic Surgery", "Functional Surgery"]
  }
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function NewsArticle({ params }: PageProps) {
  const { id } = await params;
  const article = articlesData[id];

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Article Image */}
      <section className="relative h-96 bg-gradient-to-br from-blue-50 to-indigo-50">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white max-w-4xl px-4">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                {article.category}
              </span>
              <span className="text-sm">{article.readTime}</span>
            </div>
            <h1 className="text-3xl lg:text-5xl font-bold mb-4 leading-tight">
              {article.title}
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {/* Article Meta */}
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center space-x-4">
              <Image
                src={article.author.image}
                alt={article.author.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-900">{article.author.name}</p>
                <p className="text-sm text-gray-600">{article.author.credentials}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Published</p>
              <p className="font-medium text-gray-900">{article.date}</p>
            </div>
          </div>

          {/* Introduction */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl leading-relaxed text-gray-700 mb-8">
              {article.content.introduction}
            </p>

            {/* Article Sections */}
            {article.content.sections.map((section, index) => (
              <div key={index} className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                <div className="space-y-4">
                  {section.content.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-gray-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            {/* Conclusion */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
              <p className="text-lg text-gray-800 font-medium leading-relaxed">
                {article.content.conclusion}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag) => (
              <span key={tag} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Bio */}
          <div className="bg-gray-50 rounded-xl p-8 mb-8">
            <div className="flex items-start space-x-4">
              <Image
                src={article.author.image}
                alt={article.author.name}
                width={80}
                height={80}
                className="rounded-full"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">About {article.author.name}</h3>
                <p className="text-gray-600 mb-4">
                  {article.author.name} is a specialist ophthalmologist at City Eye Specialists with extensive experience
                  in advanced eye care procedures and patient education.
                </p>
                <Link
                  href="/specialists"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  View full profile →
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {Object.values(articlesData)
                .filter(a => a.id !== article.id)
                .slice(0, 2)
                .map((relatedArticle) => (
                  <Link
                    key={relatedArticle.id}
                    href={`/news/${relatedArticle.id}`}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
                  >
                    <h4 className="font-bold text-gray-900 mb-2 line-clamp-2">
                      {relatedArticle.title}
                    </h4>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-600">{relatedArticle.category}</span>
                      <span className="text-gray-500">{relatedArticle.readTime}</span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl p-8 mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Have Questions About This Topic?</h3>
            <p className="text-blue-100 mb-6">
              Our specialists are here to provide personalized advice and treatment options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
              >
                Schedule Consultation
              </Link>
              <Link
                href="tel:+6493076565"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Call +64 9 307 6565
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Breadcrumbs */}
      <div className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
              </li>
              <li>
                <svg className="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </li>
              <li>
                <Link href="/news" className="text-gray-500 hover:text-gray-700">News</Link>
              </li>
              <li>
                <svg className="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </li>
              <li>
                <span className="text-gray-900">{article.title}</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  );
}

// Generate static params for all articles
export async function generateStaticParams() {
  return Object.keys(articlesData).map((id) => ({
    id,
  }));
}

// Generate metadata for each article
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const article = articlesData[id];

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | City Eye Specialists`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
      authors: [article.author.name],
    },
  };
}
