import React from "react"
import { Card } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">

      {/* Block 1: About Hero */}
      <section className="text-center bg-primary/10 p-12 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-gray-700 text-lg">
          We are passionate about building beautiful and functional web applications using React and Tailwind CSS.
        </p>
      </section>

      {/* Block 2: Team / Founder */}
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <Avatar className="w-32 h-32 mx-auto md:mx-0" src="/avatar.jpg" alt="Founder" />
        <div>
          <h2 className="text-2xl font-bold mb-2">Avijit Ghosh</h2>
          <p className="text-gray-600 mb-4">
            Founder & Lead Developer. Passionate about modern web technologies, UI/UX design, and creating seamless user experiences.
          </p>
          <Button>Contact Me</Button>
        </div>
      </section>

      {/* Block 3: Skills / Expertise */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">React</h3>
          <p className="text-gray-600">Building scalable and maintainable React applications.</p>
        </Card>
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Tailwind CSS</h3>
          <p className="text-gray-600">Creating responsive and beautiful UI with utility-first CSS.</p>
        </Card>
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">WordPress Headless</h3>
          <p className="text-gray-600">Integrating WordPress backend with React frontend using REST API.</p>
        </Card>
      </section>

      {/* Block 4: Mission / Vision */}
      <section className="bg-primary/10 p-12 rounded-lg text-center">
        <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
        <p className="text-gray-700 mb-6">
          To empower developers and designers by providing modern tools, clean code, and UI libraries that accelerate development.
        </p>
        <Button className="bg-primary text-white hover:bg-primary/80">Join Our Community</Button>
      </section>

    </div>
  )
}

export default About
