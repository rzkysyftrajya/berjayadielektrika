import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const projects = [
  { id: 'project-factory', title: "Project Alpha" },
  { id: 'project-panel', title: "Project Beta" },
  { id: 'project-instrumentation', title: "Project Gamma" },
  { id: 'hero-industrial', title: "Project Delta" },
  { id: 'about-engineer', title: "Project Epsilon" },
  { id: 'project-panel', title: "Project Zeta" },
];

export default function ProjectsPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <section className="max-w-3xl mb-20">
          <h1 className="text-5xl font-bold mb-6 text-slate-900">Portfolio</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => {
            const img = PlaceHolderImages.find(i => i.id === project.id);
            return (
              <Card key={index} className="rounded-none border-none shadow-sm group">
                <div className="relative aspect-[4/3] bg-slate-100 mb-6 overflow-hidden">
                  {img?.imageUrl && (
                    <Image
                      src={img.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  )}
                  <div className="absolute top-4 right-4">
                    <Badge className="rounded-none px-4 py-1">Industrial</Badge>
                  </div>
                </div>
                <CardContent className="p-0">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
