import { Button } from "@/components/ui/button"
import {
  Code2,
  Database,
  Laptop,
  Play,
  Cpu,
  Braces,
  FileCode,
  Star,
  User,
  Check,
  Mail,
  Phone,
  MapPin,
} from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-6 w-6 text-blue-500" />
              <span className="text-xl font-bold">CodingYug</span>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <a href="#courses" className="text-sm text-gray-400 hover:text-white transition-colors">
                Courses
              </a>
              <a href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">
                About
              </a>
              <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">
                Pricing
              </a>
              <Button
                variant="outline"
                size="sm"
                className="border-white/20 bg-transparent hover:bg-white/10 text-white"
              >
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a2e_1px,transparent_1px),linear-gradient(to_bottom,#1a1a2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

        <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8 lg:pt-32 lg:pb-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
              </span>
              Start Your Programming Journey Today
            </div>

            {/* Main Heading with Gradient */}
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                Master Programming
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                with Expert Guidance
              </span>
            </h1>

            {/* Subtext */}
            <p className="mb-10 text-lg text-gray-400 text-balance leading-relaxed sm:text-xl">
              Learn <span className="font-semibold text-white">C, C++, Java, Python, DBMS & Computer Architecture</span>{" "}
              from industry experts. Build a strong foundation and kickstart your tech career with Coding Yug.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 transition-all hover:shadow-xl hover:shadow-blue-500/30"
              >
                Start Learning
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 border-white/20 bg-transparent hover:bg-white/10 text-white group"
              >
                <Play className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                Watch Demo Class
              </Button>
            </div>

            {/* Course Tags */}
            <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
              {[
                { icon: Code2, label: "C & C++" },
                { icon: Laptop, label: "Java" },
                { icon: Code2, label: "Python" },
                { icon: Database, label: "DBMS" },
                { icon: Laptop, label: "Computer Architecture" },
              ].map((course, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-white/10"
                >
                  <course.icon className="h-4 w-4 text-blue-400" />
                  <span className="text-sm text-gray-300">{course.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-[#0a0a0f] to-transparent" />
      </section>

      {/* Stats Section */}
      <section className="border-t border-white/10 bg-[#0a0a0f]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { value: "10,000+", label: "Students Enrolled" },
              { value: "50+", label: "Expert Instructors" },
              { value: "100+", label: "Hours of Content" },
              { value: "4.9/5", label: "Student Rating" },
            ].map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="courses" className="py-24 bg-[#0a0a0f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold text-white text-balance mb-4 sm:text-5xl">
              Comprehensive curriculum for aspiring developers
            </h2>
            <p className="text-lg text-gray-400 text-balance leading-relaxed">
              Industry-relevant courses designed to take you from beginner to job-ready professional.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Code2,
                title: "C Programming",
                description:
                  "Master the fundamentals of programming with C. Learn pointers, memory management, and build a strong foundation.",
                color: "blue",
              },
              {
                icon: Braces,
                title: "C++ Programming",
                description:
                  "Dive into object-oriented programming with C++. Learn classes, inheritance, polymorphism, and STL.",
                color: "cyan",
              },
              {
                icon: FileCode,
                title: "Java Development",
                description:
                  "Build enterprise-grade applications with Java. Master OOP concepts, collections, multithreading, and more.",
                color: "teal",
              },
              {
                icon: Laptop,
                title: "Python Programming",
                description: "Learn Python for automation, data science, and web development. From basics to advanced.",
                color: "blue",
              },
              {
                icon: Database,
                title: "DBMS",
                description:
                  "Understand database design, SQL, normalization, transactions, and query optimization techniques.",
                color: "cyan",
              },
              {
                icon: Cpu,
                title: "Computer Architecture",
                description: "Learn CPU design, memory hierarchy, pipelining, and how computers execute instructions.",
                color: "teal",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-white/10 hover:shadow-lg hover:shadow-blue-500/10"
              >
                {/* Icon Container */}
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${
                    feature.color === "blue"
                      ? "from-blue-500/20 to-blue-600/20"
                      : feature.color === "cyan"
                        ? "from-cyan-500/20 to-cyan-600/20"
                        : "from-teal-500/20 to-teal-600/20"
                  } transition-transform group-hover:scale-110`}
                >
                  <feature.icon
                    className={`h-6 w-6 ${
                      feature.color === "blue"
                        ? "text-blue-400"
                        : feature.color === "cyan"
                          ? "text-cyan-400"
                          : "text-teal-400"
                    }`}
                  />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-gray-400 text-balance leading-relaxed">{feature.description}</p>

                {/* Hover Accent */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 to-cyan-500/0 opacity-0 transition-opacity group-hover:opacity-5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#0a0a0f] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold text-white text-balance mb-4 sm:text-5xl">What Our Students Say</h2>
            <p className="text-lg text-gray-400 text-balance leading-relaxed">
              Join thousands of students who have transformed their careers with CodingYug
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Aniket",
                role: "Software Engineer",
                review: "This course helped me easily understand DBMS concepts. The examples were super simple.",
              },
              {
                name: "Pooja",
                role: "MCA Student",
                review: "Notes are very clear and easy. I liked the diagrams and short explanations.",
              },
              {
                name: "Rahul",
                role: "B.Tech CSE",
                review: "I finally understood normalization! This is the first time it made sense.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:bg-white/10 hover:shadow-xl hover:shadow-blue-500/10"
              >
                {/* 5 Star Rating */}
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="mb-6 text-gray-300 leading-relaxed text-balance">{testimonial.review}</p>

                {/* Student Info */}
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 ring-2 ring-blue-500/20">
                    <User className="h-6 w-6 text-blue-400" />
                  </div>

                  {/* Name and Role */}
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#0a0a0f] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-4xl font-bold text-white text-balance mb-4 sm:text-5xl">
              <span className="bg-gradient-to-r from-white via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Choose Your Learning Path
              </span>
            </h2>
            <p className="text-lg text-gray-400 text-balance leading-relaxed">
              Select the perfect plan to accelerate your programming journey
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {/* Card 1 - Single Course */}
            <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Single Course</h3>
                <p className="text-gray-400 text-balance">Perfect for learning one specific subject</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">₹2,999</span>
                  <span className="text-gray-400">/course</span>
                </div>
              </div>

              <ul className="mb-8 space-y-4">
                {[
                  "Choose any 1 course",
                  "Live doubt sessions",
                  "Practice assignments",
                  "Course completion certificate",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full h-12 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all">
                Enroll Now
              </Button>
            </div>

            {/* Card 2 - Full Stack (Best Value - Highlighted) */}
            <div className="group relative rounded-3xl border-2 border-blue-500 bg-gradient-to-b from-blue-500/10 to-cyan-500/10 p-8 backdrop-blur-sm shadow-2xl shadow-blue-500/20 transition-all hover:shadow-blue-500/30">
              {/* Best Value Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-2 text-sm font-semibold text-white shadow-lg">
                  Best Value
                </div>
              </div>

              <div className="mb-6 mt-4">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  Full Stack
                </h3>
                <p className="text-gray-300 text-balance">Complete programming mastery bundle</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                    ₹9,999
                  </span>
                  <span className="text-gray-300">/6 months</span>
                </div>
              </div>

              <ul className="mb-8 space-y-4">
                {[
                  "All 6 courses included",
                  "Unlimited doubt sessions",
                  "Real-world projects",
                  "Interview preparation",
                  "Resume building",
                  "Placement assistance",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-white font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl">
                Get Started
              </Button>

              {/* Glowing Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 opacity-0 transition-opacity group-hover:opacity-100 -z-10 blur-xl" />
            </div>

            {/* Card 3 - GATE Prep */}
            <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/10">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">GATE Prep</h3>
                <p className="text-gray-400 text-balance">Comprehensive GATE CS preparation</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-bold text-white">₹14,999</span>
                  <span className="text-gray-400">/year</span>
                </div>
              </div>

              <ul className="mb-8 space-y-4">
                {[
                  "All core CS subjects",
                  "Previous year solutions",
                  "Mock tests & analysis",
                  "One-on-one mentorship",
                  "Study material included",
                  "Doubt clearing 24/7",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full h-12 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all">
                Start Preparation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gradient-to-b from-[#0a0a0f] to-[#020617] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Code2 className="h-7 w-7 text-blue-500" />
                <span className="text-2xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                  CodingYug
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Empowering students with quality programming education. Learn, practice, and build your dream tech
                career with us.
              </p>

              {/* Contact Information */}
              <div className="space-y-3">
                <a
                  href="mailto:contact@codingyug.com"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-blue-400 transition-colors group"
                >
                  <Mail className="h-4 w-4 text-blue-500 group-hover:scale-110 transition-transform" />
                  contact@codingyug.com
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-sm text-gray-400 hover:text-blue-400 transition-colors group"
                >
                  <Phone className="h-4 w-4 text-blue-500 group-hover:scale-110 transition-transform" />
                  +91 98765 43210
                </a>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <MapPin className="h-4 w-4 text-blue-500" />
                  Mumbai, India
                </div>
              </div>
            </div>

            {/* Courses Column */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Courses</h3>
              <ul className="space-y-3">
                {[
                  "C Programming",
                  "C++ Programming",
                  "Java Development",
                  "Python",
                  "DBMS",
                  "Computer Architecture",
                ].map((course) => (
                  <li key={course}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-blue-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {course}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                {["About Us", "Our Mentors", "Success Stories", "Careers"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-blue-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-3">
                {["Free Resources", "Blog", "FAQ", "Community"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-blue-400 transition-colors hover:translate-x-1 inline-block"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Footer Bottom Bar */}
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-gray-400">© 2025 Coding Yug. All rights reserved.</p>
            <p className="text-sm text-gray-400">Empowering future developers</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
