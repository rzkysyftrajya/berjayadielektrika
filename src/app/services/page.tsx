import { Cpu, Zap, Settings, ShieldCheck, Truck, Construction } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  { title: "Panel Assembly", icon: Cpu },
  { title: "Electrical Contractor", icon: Construction },
  { title: "Instrumentation", icon: Settings },
  { title: "Maintenance", icon: ShieldCheck },
  { title: "Supply", icon: Truck },
  { title: "Power Optimization", icon: Zap }
];

export default function ServicesPage() {
  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <section className="max-w-3xl mb-20">
          <h1 className="text-5xl font-bold mb-6 text-slate-900">Services</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="rounded-none border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-500 leading-relaxed mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <ul className="space-y-2">
                  {["Lorem ipsum 1", "Lorem ipsum 2", "Lorem ipsum 3"].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
