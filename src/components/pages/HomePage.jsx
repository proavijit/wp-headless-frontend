
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">

      {/* Block 1: Hero Section */}
      <section className="text-center bg-primary/10 p-12 rounded-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to My Website</h1>
        <p className="text-gray-700 mb-6">
          This is a demo home page built with React, Tailwind CSS, and shadcn/ui.
        </p>
        <Button className="bg-primary text-white hover:bg-primary/80">Get Started</Button>
      </section>

      {/* Block 2: Features */}
      <section className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-2">Fast & Responsive</h2>
          <p className="text-gray-600">Our website works seamlessly on all devices.</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-2">Easy to Customize</h2>
          <p className="text-gray-600">Built with utility-first Tailwind CSS for easy styling.</p>
        </Card>
      </section>

      {/* Block 3: Services */}
      <section className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Design</h3>
          <p className="text-gray-600">Beautiful UI components ready to use.</p>
        </Card>
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Development</h3>
          <p className="text-gray-600">Clean code, React + shadcn UI integration.</p>
        </Card>
        <Card className="p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Support</h3>
          <p className="text-gray-600">We provide fast and reliable support.</p>
        </Card>
      </section>

      {/* Block 4: Call to Action */}
      <section className="bg-primary/10 p-12 rounded-lg text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
        <p className="text-gray-700 mb-6">Join our community and start building amazing apps.</p>
        <Button className="bg-primary text-white hover:bg-primary/80">Sign Up Now</Button>
      </section>

    </div>
  )
}

export default HomePage
