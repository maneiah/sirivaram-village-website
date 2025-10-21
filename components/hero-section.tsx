"use client"
import AnimatedTitle from "./animated-title"

interface HeroSectionProps {
  onGetStarted: () => void
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  const titleWords = [
    { text: "Welcome", color: "#FFFFFF" },
    { text: "to", color: "#E8D5F2" },
    { text: "our", color: "#D4B5E8" },
    { text: "village", color: "#C095DE" },
    { text: "Sirivaram", color: "#5C3391" },
  ]

  return (
    <section id="home" className="relative w-full min-h-screen md:h-[700px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/hero-village-landscape.jpg)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(92, 51, 145, 0.6) 0%, rgba(93, 64, 134, 0.6) 30%, rgba(111, 67, 134, 0.6) 65%, rgba(49, 44, 116, 0.6) 100%)",
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 md:py-0">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl w-full">
          {/* Left Side - Text Content */}
          <div className="text-white space-y-6">
            <AnimatedTitle words={titleWords} />

            <p className="text-lg sm:text-xl md:text-lg leading-relaxed text-gray-100 text-balance">
              Sirivaram is a vibrant village community nestled in the heart of Telangana. Our village is known for its
              rich cultural heritage, warm-hearted people, and strong sense of community. We celebrate traditions while
              embracing progress, creating a unique blend of old and new. Join us to experience the authentic charm and
              hospitality of village life.
            </p>

            <button
              onClick={onGetStarted}
              className="px-8 py-3 md:px-10 md:py-4 text-white rounded-lg hover:opacity-90 transition-all transform hover:scale-105 font-semibold text-base md:text-lg shadow-lg"
              style={{
                background:
                  "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)",
              }}
            >
              Get Started
            </button>
          </div>

          {/* Right Side - Temple Image */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20 backdrop-blur-sm">
                <img
                  src="/jai-shree-ram-temple-traditional-hindu-temple-arch.jpg"
                  alt="Jai Shree Ram Temple - Sirivaram"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full opacity-20"
                style={{
                  background:
                    "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
