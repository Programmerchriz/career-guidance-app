import { FaGithub, FaLinkedin } from "react-icons/fa";

import { Separator } from "@/components/ui/separator";

import Logo from "@/components/shared/Navbar/Logo";
import Section from "@/components/shared/Section";

export default function Footer() {
  return (
    <footer className="border-t">
      <Section className="py-12">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div>
            <Logo />

            <p className="mt-5 max-w-sm text-muted-foreground">
              AI-powered career guidance that helps students and professionals
              discover their ideal career paths.
            </p>
          </div>

          <div className="grid gap-3 text-sm">
            <a href="#features" className="hover:text-primary">
              Features
            </a>

            <a href="#testimonials" className="hover:text-primary">
              Testimonials
            </a>

            <a href="#faq" className="hover:text-primary">
              FAQ
            </a>

            <a href="#contact" className="hover:text-primary">
              Contact
            </a>
          </div>

          <div className="flex gap-5">
            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              {/* <FaMail /> */}
            </a>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Career Compass. All rights reserved.
        </p>
      </Section>
    </footer>
  );
}
