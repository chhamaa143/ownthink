import SEO from "../components/SEO";
import PageHeader from "../components/PageHeader";
import ContactSection from "../components/home/ContactSection";

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description="Contact OwnThink for Meta Ads, social media management, website design and AI videos. Email, WhatsApp or send us a message."
      />
      <PageHeader
        label="Contact Us"
        title="Get In"
        highlight="Touch"
        description="Share your requirements and we will get back to you with the next steps."
      />
      <ContactSection id="contact-form" />
    </>
  );
}