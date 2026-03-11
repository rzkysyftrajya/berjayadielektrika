import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Lightbulb } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'team-lead');

  return (
    <div className="py-24">
      <div className="container mx-auto px-4">
        <section className="max-w-3xl mb-24">
          <h1 className="text-5xl font-bold mb-8 text-slate-900">About Us</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-12 mb-32">
          <Card className="border-none bg-slate-50 p-8 rounded-none">
            <CardContent className="p-0 space-y-6">
              <Target className="w-12 h-12 text-primary" />
              <h2 className="text-3xl font-bold">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </CardContent>
          </Card>
          <Card className="border-none bg-slate-900 text-white p-8 rounded-none">
            <CardContent className="p-0 space-y-6">
              <Lightbulb className="w-12 h-12 text-primary" />
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[4/5] bg-slate-100">
            {profileImage?.imageUrl && (
              <Image
                src={profileImage.imageUrl}
                alt="Leadership"
                fill
                className="object-cover"
              />
            )}
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">Leadership</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <div className="pt-6 border-t border-slate-200">
              <p className="font-bold text-xl">Ir Roby Yetsun Jaya</p>
              <p className="text-primary font-medium">Founding Consultant</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
