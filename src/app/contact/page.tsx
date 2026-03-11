
import { ContactForm } from "@/components/forms/contact-form";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-[#333333]">Contact Us</h1>
        <p className="text-xl text-muted-foreground">
          Ready to discuss your project? Get in touch with our engineering team for a free consultation or technical inquiry.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-10">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-[#333333] flex items-center gap-2">
              <span className="w-1 h-6 bg-primary"></span> Get in Touch
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-[#333333]">Phone / WhatsApp</h3>
                  <p className="text-muted-foreground">+62 (0) 812-3456-7890</p>
                  <p className="text-muted-foreground">+62 (0) 811-9876-5432</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-[#333333]">Email Address</h3>
                  <p className="text-muted-foreground">info@bpdielektrika.com</p>
                  <p className="text-muted-foreground">sales@bpdielektrika.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-[#333333]">Head Office</h3>
                  <p className="text-muted-foreground">Industrial Hub Zone A1, No. 45</p>
                  <p className="text-muted-foreground">West Java, Indonesia 17530</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-[#333333]">Business Hours</h3>
                  <p className="text-muted-foreground">Mon - Fri: 08:00 AM - 05:00 PM</p>
                  <p className="text-muted-foreground">Saturday: 08:00 AM - 12:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-xl transition-all shadow-md"
            >
              <MessageSquare className="h-5 w-5" />
              Chat on WhatsApp
            </a>
          </div>

          <div className="h-64 rounded-2xl bg-secondary relative overflow-hidden shadow-inner border border-border/50">
            {/* Google Map Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center p-4">
                <MapPin className="h-10 w-10 text-primary mx-auto mb-2 opacity-50" />
                <p className="text-sm font-semibold text-muted-foreground">Google Map View</p>
                <p className="text-xs text-muted-foreground italic">(Integration Placeholder)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-border/40">
            <h2 className="text-2xl font-bold text-[#333333] mb-8">Send an Inquiry</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
