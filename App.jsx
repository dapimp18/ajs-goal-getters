import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Star, Shield, Users, Heart, Clock, Calendar, MapPin, Phone, Mail, Menu, X, ChevronDown } from 'lucide-react'
import './App.css'

// Import assets
import logoImage from './assets/logo.png'
import heroImage from './assets/hero_illustration.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    phone: '',
    email: '',
    session: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitMessage('Thank you! We\'ll be in touch soon to arrange your free taster session.')
      setIsSubmitting(false)
      setFormData({
        parentName: '',
        childName: '',
        childAge: '',
        phone: '',
        email: '',
        session: '',
        message: ''
      })
    }, 2000)
  }

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Add scroll effect for navbar
  const [isScrolled, setIsScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-green-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="AJ's Goal Getters" className="w-12 h-12 rounded-lg" />
              <span className="font-bold text-xl text-gray-800">AJ's Goal Getters</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('timetable')}
                className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
              >
                Timetable
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-gray-700 hover:text-sky-600 transition-colors font-medium"
              >
                Pricing
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 hover:shadow-lg"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200 bg-white/95 backdrop-blur-sm rounded-lg">
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-left text-gray-700 hover:text-sky-600 transition-colors font-medium py-2"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('timetable')}
                  className="text-left text-gray-700 hover:text-sky-600 transition-colors font-medium py-2"
                >
                  Timetable
                </button>
                <button 
                  onClick={() => scrollToSection('pricing')}
                  className="text-left text-gray-700 hover:text-sky-600 transition-colors font-medium py-2"
                >
                  Pricing
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 text-center"
                >
                  Book Now
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 pt-24 pb-16 md:py-32 bg-gradient-to-br from-sky-100 via-white to-green-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left animate-fade-in">
              <img 
                src={logoImage} 
                alt="AJ's Goal Getters Logo" 
                className="w-48 md:w-64 h-auto mx-auto md:mx-0 mb-6 rounded-2xl shadow-lg animate-float"
              />
              <h1 className="hero-title text-4xl md:text-6xl font-bold text-gray-800 mb-4 gradient-text">
                Play. Learn. Smile. Score!
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                Fun football classes for ages 2–5 in East London. Building confidence, 
                coordination and teamwork through imaginative play.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button 
                  onClick={() => scrollToSection('contact')}
                  size="lg" 
                  className="btn-primary bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Book a Free Taster
                </Button>
                <Button 
                  onClick={() => scrollToSection('timetable')}
                  variant="outline" 
                  size="lg"
                  className="btn-secondary border-2 border-sky-500 text-sky-600 hover:bg-sky-50 px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  See Timetable
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src={heroImage} 
                alt="Child playing football" 
                className="w-full max-w-md h-auto rounded-3xl shadow-2xl animate-bounce-gentle"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programme Highlights */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose AJ's Goal Getters?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-hover text-center p-6 rounded-2xl shadow-lg border-2 border-sky-100 hover:border-sky-200 transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Shield className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">Safeguarding-First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">DBS checked coaches with first aid training for your peace of mind.</p>
              </CardContent>
            </Card>

            <Card className="card-hover text-center p-6 rounded-2xl shadow-lg border-2 border-green-100 hover:border-green-200 transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Heart className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">Play-Based Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Fun games and activities with no pressure - just pure enjoyment!</p>
              </CardContent>
            </Card>

            <Card className="card-hover text-center p-6 rounded-2xl shadow-lg border-2 border-sky-100 hover:border-sky-200 transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Users className="w-8 h-8 text-sky-600" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">Tiny Groups</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Small class sizes ensure every child gets individual attention.</p>
              </CardContent>
            </Card>

            <Card className="card-hover text-center p-6 rounded-2xl shadow-lg border-2 border-red-100 hover:border-red-200 transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Heart className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle className="text-xl font-bold text-gray-800">Parent-Friendly</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Join in the high-fives! Safe, inclusive environment for all families.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Age Groups */}
      <section className="py-16 px-4 bg-gradient-to-r from-sky-50 to-green-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Perfect for Every Little Footballer
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-hover p-8 rounded-2xl shadow-xl border-2 border-sky-200 bg-white transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-sky-600 mb-2">Tiny Boots</CardTitle>
                <CardDescription className="text-lg text-gray-600">Ages 2–3</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-3 hover:text-sky-600 transition-colors">
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></div>
                    Story-led games and adventures
                  </li>
                  <li className="flex items-center gap-3 hover:text-sky-600 transition-colors">
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></div>
                    Balance and coordination activities
                  </li>
                  <li className="flex items-center gap-3 hover:text-sky-600 transition-colors">
                    <div className="w-2 h-2 bg-sky-500 rounded-full animate-pulse"></div>
                    Soft, safe equipment designed for toddlers
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="card-hover p-8 rounded-2xl shadow-xl border-2 border-green-200 bg-white transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-green-600 mb-2">Mini Strikers</CardTitle>
                <CardDescription className="text-lg text-gray-600">Ages 4–5</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center gap-3 hover:text-green-600 transition-colors">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Basic dribbling and shooting skills
                  </li>
                  <li className="flex items-center gap-3 hover:text-green-600 transition-colors">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Teamwork and sharing activities
                  </li>
                  <li className="flex items-center gap-3 hover:text-green-600 transition-colors">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Reward sticker charts and celebrations
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section id="timetable" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Class Timetable
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="card-hover p-6 rounded-2xl shadow-lg border-2 border-sky-100 hover:border-sky-200 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-sky-600" />
                  <CardTitle className="text-lg font-bold text-gray-800">Saturday Morning</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">9:00 AM - 9:45 AM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">Victoria Park</span>
                  </div>
                </div>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Reserve Taster
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover p-6 rounded-2xl shadow-lg border-2 border-green-100 hover:border-green-200 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                  <CardTitle className="text-lg font-bold text-gray-800">Sunday Afternoon</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">2:00 PM - 2:45 PM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">Hackney Downs</span>
                  </div>
                </div>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Reserve Taster
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover p-6 rounded-2xl shadow-lg border-2 border-red-100 hover:border-red-200 transition-all duration-300">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-red-600" />
                  <CardTitle className="text-lg font-bold text-gray-800">Wednesday Evening</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">4:30 PM - 5:15 PM</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">Mile End Park</span>
                  </div>
                </div>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Reserve Taster
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-4 bg-gradient-to-r from-green-50 to-sky-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Simple, Fair Pricing
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-hover p-8 rounded-2xl shadow-xl border-2 border-sky-200 bg-white text-center transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-sky-600 mb-2">Free Taster</CardTitle>
                <div className="text-4xl font-bold text-gray-800 mb-2">£0</div>
                <CardDescription className="text-gray-600">Try before you commit</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">Perfect introduction to see if your little one loves it!</p>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover p-8 rounded-2xl shadow-xl border-2 border-green-200 bg-white text-center transform scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-green-600 mb-2">Term Plan</CardTitle>
                <div className="text-4xl font-bold text-gray-800 mb-2">£5</div>
                <CardDescription className="text-gray-600">Per class, billed per term</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">Best value for regular attendance and skill development.</p>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="card-hover p-8 rounded-2xl shadow-xl border-2 border-red-200 bg-white text-center transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-red-600 mb-2">Sibling Discount</CardTitle>
                <div className="text-4xl font-bold text-gray-800 mb-2">10%</div>
                <CardDescription className="text-gray-600">Off second child onwards</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6">Bring the whole family and save on additional children!</p>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Where We Play
          </h2>
          <div className="bg-gradient-to-br from-sky-100 to-green-100 rounded-2xl h-64 flex items-center justify-center mb-8 hover:shadow-lg transition-all duration-300">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-gray-500 mx-auto mb-4 animate-bounce-gentle" />
              <p className="text-gray-600 text-lg font-semibold">Interactive Map Coming Soon</p>
              <p className="text-gray-500">Victoria Park • Hackney Downs • Mile End Park</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gradient-to-r from-sky-50 to-green-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            What Parents Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-hover p-6 rounded-2xl shadow-lg bg-white border-2 border-sky-100 transition-all duration-300">
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current animate-pulse" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "My 3-year-old absolutely loves the classes! The coaches are amazing with the little ones."
                </p>
                <p className="text-gray-600 font-semibold">- Sarah M.</p>
              </CardContent>
            </Card>

            <Card className="card-hover p-6 rounded-2xl shadow-lg bg-white border-2 border-green-100 transition-all duration-300">
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current animate-pulse" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Perfect introduction to football. No pressure, just fun and learning through play."
                </p>
                <p className="text-gray-600 font-semibold">- James T.</p>
              </CardContent>
            </Card>

            <Card className="card-hover p-6 rounded-2xl shadow-lg bg-white border-2 border-red-100 transition-all duration-300">
              <CardContent>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current animate-pulse" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Both my kids attend and they've grown so much in confidence. Highly recommend!"
                </p>
                <p className="text-gray-600 font-semibold">- Emma L.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Get Started Today
          </h2>
          <Card className="p-8 rounded-2xl shadow-xl border-2 border-sky-200">
            <CardContent>
              {submitMessage ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-green-600 text-lg font-semibold mb-4">{submitMessage}</p>
                  <Button 
                    onClick={() => setSubmitMessage('')}
                    className="bg-sky-500 hover:bg-sky-600 text-white rounded-xl"
                  >
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="parentName" className="text-gray-700 font-semibold">Parent Name</Label>
                      <Input 
                        id="parentName" 
                        value={formData.parentName}
                        onChange={(e) => handleInputChange('parentName', e.target.value)}
                        placeholder="Your name" 
                        className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500 transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="childName" className="text-gray-700 font-semibold">Child Name</Label>
                      <Input 
                        id="childName" 
                        value={formData.childName}
                        onChange={(e) => handleInputChange('childName', e.target.value)}
                        placeholder="Your child's name" 
                        className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500 transition-colors"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="childAge" className="text-gray-700 font-semibold">Child Age</Label>
                      <Select value={formData.childAge} onValueChange={(value) => handleInputChange('childAge', value)}>
                        <SelectTrigger className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500">
                          <SelectValue placeholder="Select age" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 years old</SelectItem>
                          <SelectItem value="3">3 years old</SelectItem>
                          <SelectItem value="4">4 years old</SelectItem>
                          <SelectItem value="5">5 years old</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-gray-700 font-semibold">Phone</Label>
                      <Input 
                        id="phone" 
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Your phone number" 
                        className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-semibold">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your.email@example.com" 
                      className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="session" className="text-gray-700 font-semibold">Preferred Session</Label>
                    <Select value={formData.session} onValueChange={(value) => handleInputChange('session', value)}>
                      <SelectTrigger className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500">
                        <SelectValue placeholder="Choose a session" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="saturday">Saturday Morning - Victoria Park</SelectItem>
                        <SelectItem value="sunday">Sunday Afternoon - Hackney Downs</SelectItem>
                        <SelectItem value="wednesday">Wednesday Evening - Mile End Park</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-gray-700 font-semibold">Message (Optional)</Label>
                    <Textarea 
                      id="message" 
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Any questions or special requirements?" 
                      className="mt-2 rounded-xl border-2 border-gray-200 focus:border-sky-500 transition-colors"
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-sky-500 hover:bg-sky-600 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left">
              <img 
                src={logoImage} 
                alt="AJ's Goal Getters Logo" 
                className="w-32 h-auto mx-auto md:mx-0 mb-4 rounded-xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <div className="text-center">
              <p className="text-gray-300 mb-4">
                © 2025 AJ's Goal Getters. All rights reserved.
              </p>
              <div className="flex justify-center gap-6">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-sky-400 hover:text-sky-300 transition-colors"
                >
                  Enquiry
                </button>
                <a href="#faq" className="text-sky-400 hover:text-sky-300 transition-colors">
                  FAQ
                </a>
              </div>
            </div>

            <div className="text-center md:text-right">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-center md:justify-end gap-2 hover:text-sky-300 transition-colors">
                  <Mail className="w-4 h-4" />
                  <span className="text-gray-300">hello@ajsgoalgetters.co.uk</span>
                </div>
                <div className="flex items-center justify-center md:justify-end gap-2 hover:text-sky-300 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="text-gray-300">East London</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-sky-500 hover:bg-sky-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-40"
      >
        <ChevronDown className="w-6 h-6 rotate-180" />
      </button>
    </div>
  )
}

export default App

