export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "rgb(92, 51, 145)" }}>
            About Sirivaram
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgb(111, 67, 134)" }}>
            Discover the heart and soul of our village community
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12">
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src="/traditional-village-families-community-gathering.jpg"
              alt="Sirivaram Village Community"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: "rgb(92, 51, 145)" }}>
                Our Heritage
              </h3>
              <p className="leading-relaxed" style={{ color: "rgb(111, 67, 134)" }}>
                Sirivaram is a beautiful village with a rich cultural heritage spanning generations. Our community is
                built on values of unity, tradition, and progress. With over 500 families living in harmony, we preserve
                our ancestral customs while welcoming modern development.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: "rgb(92, 51, 145)" }}>
                Our People
              </h3>
              <p className="leading-relaxed" style={{ color: "rgb(111, 67, 134)" }}>
                The people of Sirivaram are known for their warmth, hospitality, and strong work ethic. Farmers,
                artisans, and entrepreneurs work together to build a prosperous community. Our families maintain deep
                roots in agriculture while embracing new opportunities for growth and education.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: "rgb(92, 51, 145)" }}>
                Community Spirit
              </h3>
              <p className="leading-relaxed" style={{ color: "rgb(111, 67, 134)" }}>
                We believe in the power of community. Together, we work towards sustainable development and preserve our
                cultural traditions while embracing modern opportunities. Every celebration, festival, and gathering
                strengthens our bonds.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div
            className="bg-white p-4 md:p-6 rounded-lg text-center border-2 shadow-md"
            style={{ borderColor: "rgb(92, 51, 145)" }}
          >
            <p className="text-2xl md:text-3xl font-bold" style={{ color: "rgb(92, 51, 145)" }}>
              500+
            </p>
            <p className="text-sm md:text-base mt-2" style={{ color: "rgb(111, 67, 134)" }}>
              Families
            </p>
          </div>
          <div
            className="bg-white p-4 md:p-6 rounded-lg text-center border-2 shadow-md"
            style={{ borderColor: "rgb(92, 51, 145)" }}
          >
            <p className="text-2xl md:text-3xl font-bold" style={{ color: "rgb(92, 51, 145)" }}>
              50+
            </p>
            <p className="text-sm md:text-base mt-2" style={{ color: "rgb(111, 67, 134)" }}>
              Years Heritage
            </p>
          </div>
          <div
            className="bg-white p-4 md:p-6 rounded-lg text-center border-2 shadow-md"
            style={{ borderColor: "rgb(92, 51, 145)" }}
          >
            <p className="text-2xl md:text-3xl font-bold" style={{ color: "rgb(92, 51, 145)" }}>
              100%
            </p>
            <p className="text-sm md:text-base mt-2" style={{ color: "rgb(111, 67, 134)" }}>
              Community
            </p>
          </div>
          <div
            className="bg-white p-4 md:p-6 rounded-lg text-center border-2 shadow-md"
            style={{ borderColor: "rgb(92, 51, 145)" }}
          >
            <p className="text-2xl md:text-3xl font-bold" style={{ color: "rgb(92, 51, 145)" }}>
              1000+
            </p>
            <p className="text-sm md:text-base mt-2" style={{ color: "rgb(111, 67, 134)" }}>
              People
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
