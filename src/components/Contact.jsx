import React from "react";
import SectionTitle from "./SectionTitle";
import { contactLinks, EMAIL } from "../data";
import Separator from "./Separator";

const ContactLink = ({ href, icon: Icon, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-ink flex items-center gap-x-2 min-h-[44px] text-[18px] font-medium cursor-pointer underline-offset-4 hover:underline"
  >
    {<Icon size={20} weight="light" />}

    {children}
  </a>
);

function Contact() {
  return (
    <section
      id="contact"
      className="w-full px-4 sm:px-6 lg:px-10 mt-20 md:mt-[148px] mb-20 md:mb-[148px] scroll-mt-24 text-ink"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <SectionTitle title={"Say Hello"} />

        <a
          href={`mailto:${EMAIL}`}
          className="inline-block text-ink text-[clamp(1.25rem,6vw,3.5rem)] font-bold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere] underline decoration-accent decoration-[0.07em] underline-offset-[0.14em] py-2 mb-4 md:mb-6 cursor-pointer"
        >
          {EMAIL}
        </a>
        <div className="flex flex-col md:flex-row md:items-center gap-x-3">
          {contactLinks.map((link, index) => (
            <React.Fragment key={link.href}>
              {index > 0 && <Separator />}
              <ContactLink href={link.href} icon={link.icon}>
                {link.text}
              </ContactLink>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
