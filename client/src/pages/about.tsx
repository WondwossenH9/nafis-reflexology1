import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Foot Reflexology
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the ancient healing art that connects your feet to your
              entire body's wellbeing
            </p>
          </div>
        </div>
      </section>

      {/* What is Reflexology */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Foot pressure points therapy and reflexology chart"
                className="rounded-xl shadow-lg w-full h-auto mb-8 lg:mb-0"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                What is Foot Reflexology?
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Foot reflexology is an ancient healing practice that applies
                pressure to specific points on the feet, hands, and ears. These
                points correspond to different organs and systems throughout the
                body. By stimulating these reflex points, we can promote
                healing, reduce stress, and restore natural balance.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-pink-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-brand-pink-600 text-sm font-bold">
                      1
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Ancient Origins
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Practiced for over 5,000 years in Chinese and Egyptian
                      cultures
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-pink-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-brand-pink-600 text-sm font-bold">
                      2
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Holistic Approach
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Treats the whole body through targeted foot pressure
                      points
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-brand-pink-100 rounded-full flex items-center justify-center mr-4 mt-1">
                    <span className="text-brand-pink-600 text-sm font-bold">
                      3
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Natural Healing
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Stimulates the body's natural ability to heal and restore
                      balance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">😌</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Stress Relief</h4>
              <p className="text-gray-600 text-sm">
                Reduces cortisol levels and promotes deep relaxation
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💓</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Better Circulation
              </h4>
              <p className="text-gray-600 text-sm">
                Improves blood flow and oxygen delivery
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Pain Reduction
              </h4>
              <p className="text-gray-600 text-sm">
                Natural pain relief for chronic conditions
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌿</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Detoxification
              </h4>
              <p className="text-gray-600 text-sm">
                Supports the body's natural cleansing processes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How Reflexology Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the science and principles behind this ancient
              healing practice
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🗺️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Reflex Maps
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Your feet contain a map of your entire body. Each area of the
                foot corresponds to specific organs, glands, and body systems.
                By applying pressure to these reflex points, we can influence
                the corresponding areas of your body.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Energy Pathways
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Reflexology works on the principle that energy pathways run
                throughout the body. When these pathways become blocked, illness
                and discomfort can result. Targeted pressure helps clear these
                blockages.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-brand-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🔄</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Natural Response
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The pressure applied during reflexology triggers the body's
                natural healing response. This includes improved circulation,
                reduced inflammation, and the release of endorphins for natural
                pain relief.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Meet Your Certified Reflexologist
              </h2>
              <div className="w-24 h-1 bg-brand-pink-600 mx-auto mb-6"></div>
            </div>
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                With over 10 years of experience in reflexology and holistic
                healing, I am certified by the International Institute of
                Reflexology and the American Reflexology Certification Board. My
                passion for natural healing drives me to provide personalized
                treatments that address your unique wellness needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                  Certified Reflexologist
                </Badge>
                <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                  10+ Years Experience
                </Badge>
                <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                  Holistic Health Practitioner
                </Badge>
                <Badge className="bg-brand-pink-100 text-brand-pink-700 hover:bg-brand-pink-200">
                  Continuing Education
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Research */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Scientific Research
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Evidence-based benefits supported by clinical studies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Pain Management
              </h3>
              <p className="text-gray-600 mb-4">
                A 2019 systematic review found that reflexology significantly
                reduced pain intensity in patients with various chronic pain
                conditions, including arthritis, fibromyalgia, and lower back
                pain.
              </p>
              <p className="text-sm text-brand-pink-600 font-medium">
                Published in Pain Management Nursing
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Stress and Anxiety
              </h3>
              <p className="text-gray-600 mb-4">
                Multiple clinical trials have demonstrated that reflexology
                effectively reduces cortisol levels and anxiety scores,
                promoting relaxation and improving overall mental well-being.
              </p>
              <p className="text-sm text-brand-pink-600 font-medium">
                Journal of Alternative and Complementary Medicine
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Blood Pressure
              </h3>
              <p className="text-gray-600 mb-4">
                Studies show that regular reflexology sessions can help lower
                both systolic and diastolic blood pressure in individuals with
                hypertension, supporting cardiovascular health.
              </p>
              <p className="text-sm text-brand-pink-600 font-medium">
                American Journal of Hypertension
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Sleep Quality
              </h3>
              <p className="text-gray-600 mb-4">
                Research indicates that reflexology can improve sleep quality
                and duration, particularly beneficial for individuals suffering
                from insomnia or sleep disturbances.
              </p>
              <p className="text-sm text-brand-pink-600 font-medium">
                Sleep Medicine Reviews
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
