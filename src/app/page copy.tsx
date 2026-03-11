import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Activity, Factory, ShieldCheck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-industrial');
  const projectImage = PlaceHolderImages.find(img => img.id === 'project-factory');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              Berjaya Prima <span className="text-primary">Dielektrika</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-none h-14 px-8 font-bold" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-none h-14 px-8 font-bold" asChild>
                <Link href="/services">Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Services</h2>
            <div className="w-20 h-1.5 bg-primary"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Panel Assembly", icon: Cpu },
              { title: "Electrical Contractor", icon: Factory },
              { title: "Instrumentation", icon: Activity },
            ].map((service, idx) => (
              <div key={idx} className="p-8 border border-slate-100 hover:shadow-xl transition-shadow">
                <service.icon className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video">
              {projectImage?.imageUrl && (
                <Image
                  src={projectImage.imageUrl}
                  alt="Featured"
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">Project Excellence</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <ul className="space-y-3">
                {["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900 rounded-none h-12 px-8" asChild>
                <Link href="/projects">View Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">Work With Us</h2>
          <p className="text-slate-800 mb-10 max-w-xl mx-auto font-medium">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <Button size="lg" variant="secondary" className="bg-slate-900 text-white hover:bg-slate-800 rounded-none h-14 px-12 font-bold" asChild>
            <Link href="/contact">Get A Quote</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
