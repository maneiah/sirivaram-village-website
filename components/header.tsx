"use client"

import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

interface HeaderProps {
  onLoginClick: () => void
  onRegisterClick: () => void
}

export default function Header({ onLoginClick, onRegisterClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border shadow-sm transition-all duration-300 ${
        isScrolled ? "bg-white" : "bg-white"
      }`}
      style={{
        backgroundColor: isScrolled ? "white" : "white",
        boxShadow: isScrolled ? "0 4px 12px rgba(92, 51, 145, 0.15)" : "0 1px 3px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center transition-all duration-300"
              style={{
                background: isScrolled
                  ? "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)"
                  : "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)",
              }}
            >
              <span className="text-white font-bold text-lg md:text-xl">S</span>
            </div>
            <div className="hidden sm:block">
              <h1
                className="text-lg md:text-xl font-bold transition-colors duration-300"
                style={{ color: isScrolled ? "rgb(92, 51, 145)" : "rgb(92, 51, 145)" }}
              >
                Sirivaram
              </h1>
              <p
                className="text-xs md:text-sm transition-colors duration-300"
                style={{ color: isScrolled ? "rgb(111, 67, 134)" : "rgb(111, 67, 134)" }}
              >
                Village Portal
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className="transition-colors"
              style={{ color: "rgb(49, 44, 116)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgb(92, 51, 145)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgb(49, 44, 116)")}
            >
              Home
            </a>
            <a
              href="#about"
              className="transition-colors"
              style={{ color: "rgb(49, 44, 116)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgb(92, 51, 145)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgb(49, 44, 116)")}
            >
              About
            </a>
            <a
              href="#contact"
              className="transition-colors"
              style={{ color: "rgb(49, 44, 116)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgb(92, 51, 145)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgb(49, 44, 116)")}
            >
              Contact
            </a>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onLoginClick}
              className="px-6 py-2 border-2 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              style={{ borderColor: "rgb(92, 51, 145)", color: "rgb(92, 51, 145)" }}
            >
              Login
            </button>
            <button
              onClick={onRegisterClick}
              className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
              style={{
                background:
                  "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)",
              }}
            >
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            style={{ color: "rgb(92, 51, 145)" }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <nav className="flex flex-col gap-4 pt-4">
              <a href="#home" className="transition-colors" style={{ color: "rgb(49, 44, 116)" }}>
                Home
              </a>
              <a href="#about" className="transition-colors" style={{ color: "rgb(49, 44, 116)" }}>
                About
              </a>
              <a href="#contact" className="transition-colors" style={{ color: "rgb(49, 44, 116)" }}>
                Contact
              </a>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    onLoginClick()
                    setIsMenuOpen(false)
                  }}
                  className="flex-1 px-4 py-2 border-2 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                  style={{ borderColor: "rgb(92, 51, 145)", color: "rgb(92, 51, 145)" }}
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    onRegisterClick()
                    setIsMenuOpen(false)
                  }}
                  className="flex-1 px-4 py-2 text-white rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
                  style={{
                    background:
                      "linear-gradient(rgb(92, 51, 145) 0%, rgb(93, 64, 134) 30%, rgb(111, 67, 134) 65%, rgb(49, 44, 116) 100%)",
                  }}
                >
                  Register
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
