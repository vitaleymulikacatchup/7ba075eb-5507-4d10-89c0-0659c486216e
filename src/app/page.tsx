"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Award, Bed, Briefcase, Building, Gift, HelpCircle, Heart, MapPin, MessageCircle, Phone, Sparkles, Star, Users, Gem } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="The Azure Hotel"
          button={{
            text: "Book Now",
            href: "https://booking.example.com"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Experience Luxury Redefined"
          description="Discover unparalleled elegance and world-class hospitality at The Azure Hotel, where every moment becomes an unforgettable memory."
          tag="5-Star Experience"
          tagIcon={Star}
          buttons={[
            {
              text: "Book Your Stay",
              href: "https://booking.example.com"
            },
            {
              text: "Explore Rooms",
              href: "rooms"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/34428372/pexels-photo-34428372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="The Azure Hotel luxury exterior"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="About The Azure Hotel"
          description="Nestled in a prime location, The Azure Hotel stands as a beacon of luxury and sophistication, offering an extraordinary hospitality experience for discerning travelers."
          tag="Our Story"
          tagIcon={Building}
          bulletPoints={[
            {
              title: "Premium Location",
              description: "Situated in the heart of the city with breathtaking views",
              icon: MapPin
            },
            {
              title: "Award-Winning Service",
              description: "Recognized globally for exceptional hospitality standards",
              icon: Award
            },
            {
              title: "Luxury Amenities",
              description: "World-class facilities designed for ultimate comfort",
              icon: Gem
            }
          ]}
          imageSrc="https://images.pexels.com/photos/34428372/pexels-photo-34428372.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Hotel exterior architecture"
          imagePosition="right"
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardThree
          title="Luxury Accommodations"
          description="Choose from our collection of elegantly designed rooms and suites, each offering unparalleled comfort and stunning views."
          tag="Premium Rooms"
          tagIcon={Bed}
          products={[
            {
              id: "1",
              name: "Ocean View Deluxe Room",
              price: "$299/night",
              imageSrc: "https://images.pexels.com/photos/460537/pexels-photo-460537.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Deluxe room with ocean view",
              initialQuantity: 1
            },
            {
              id: "2",
              name: "Presidential Suite",
              price: "$899/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Presidential suite luxury interior",
              initialQuantity: 1
            },
            {
              id: "3",
              name: "Garden Villa with Pool",
              price: "$649/night",
              imageSrc: "https://images.pexels.com/photos/19840953/pexels-photo-19840953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Garden villa with private pool",
              initialQuantity: 1
            }
          ]}
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardOne
          title="World-Class Amenities"
          description="Indulge in our exceptional facilities designed to elevate your stay and create lasting memories."
          tag="Facilities"
          tagIcon={Sparkles}
          features={[
            {
              title: "Spa & Wellness Center",
              description: "Rejuvenate your mind and body at our award-winning spa featuring traditional and modern treatments.",
              imageSrc: "https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury spa treatment room",
              button: {
                text: "Book Treatment",
                href: "https://spa.example.com"
              }
            },
            {
              title: "Fine Dining Restaurant",
              description: "Experience culinary excellence with our world-renowned chef's innovative cuisine and extensive wine selection.",
              imageSrc: "https://images.pexels.com/photos/27626759/pexels-photo-27626759.png?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fine dining restaurant interior",
              button: {
                text: "View Menu",
                href: "https://restaurant.example.com"
              }
            },
            {
              title: "Infinity Pool & Terrace",
              description: "Relax by our stunning infinity pool while enjoying panoramic views and premium poolside service.",
              imageSrc: "https://images.pexels.com/photos/2149421/pexels-photo-2149421.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Infinity pool with ocean view",
              button: {
                text: "Pool Hours",
                href: "facilities"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="Exclusive Packages"
          description="Discover our curated packages designed to make your stay extraordinary with added value and special perks."
          tag="Special Offers"
          tagIcon={Gift}
          plans={[
            {
              id: "romantic",
              badge: "Most Popular",
              badgeIcon: Heart,
              price: "$449/night",
              subtitle: "Perfect for couples and special occasions",
              buttons: [
                {
                  text: "Book Package",
                  href: "https://booking.example.com/romantic"
                },
                {
                  text: "Learn More",
                  href: "packages"
                }
              ],
              features: [
                "Ocean view deluxe room",
                "Welcome champagne & chocolates",
                "Couples spa treatment",
                "Private dinner on terrace",
                "Late checkout until 2 PM"
              ]
            },
            {
              id: "business",
              badge: "Business Choice",
              badgeIcon: Briefcase,
              price: "$369/night",
              subtitle: "Ideal for business travelers",
              buttons: [
                {
                  text: "Book Package",
                  href: "https://booking.example.com/business"
                },
                {
                  text: "Learn More",
                  href: "packages"
                }
              ],
              features: [
                "Executive room with workspace",
                "High-speed Wi-Fi",
                "Business center access",
                "Complimentary breakfast",
                "Express laundry service"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Discover why travelers from around the world choose The Azure Hotel for their most memorable stays."
          tag="Guest Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              role: "Travel Blogger",
              company: "Wanderlust Magazine",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Mitchell smiling"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "CEO",
              company: "Tech Innovations Inc",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3777565/pexels-photo-3777565.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael Chen professional photo"
            },
            {
              id: "3",
              name: "Emily Rodriguez",
              role: "Wedding Planner",
              company: "Elegant Events",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3063478/pexels-photo-3063478.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emily Rodriguez happy portrait"
            },
            {
              id: "4",
              name: "David Thompson",
              role: "Investment Manager",
              company: "Capital Partners",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/31465722/pexels-photo-31465722.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Thompson professional headshot"
            },
            {
              id: "5",
              name: "Lisa Park",
              role: "Wellness Coach",
              company: "Mindful Living",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/2306203/pexels-photo-2306203.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Lisa Park relaxing spa photo"
            },
            {
              id: "6",
              name: "James Wilson",
              role: "Architect",
              company: "Wilson Design Studio",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/450214/pexels-photo-450214.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "James Wilson professional portrait"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Leading Hotel Brands"
          description="Join the network of prestigious hospitality partners who trust our standards of excellence."
          tag="Partners"
          tagIcon={Users}
          logos={[
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/11432738/pexels-photo-11432738.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
            "https://images.pexels.com/photos/691067/pexels-photo-691067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about your stay at The Azure Hotel."
          tag="Help Center"
          tagIcon={HelpCircle}
          faqs={[
            {
              id: "1",
              title: "What time is check-in and check-out?",
              content: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out are available upon request and subject to availability."
            },
            {
              id: "2",
              title: "Do you offer airport transportation?",
              content: "Yes, we provide complimentary airport shuttle service. Please contact our concierge at least 24 hours in advance to arrange your transfer."
            },
            {
              id: "3",
              title: "What dining options are available?",
              content: "We feature a fine dining restaurant, casual café, rooftop bar, and 24-hour room service. All venues offer extensive menus with local and international cuisine."
            },
            {
              id: "4",
              title: "Is parking available at the hotel?",
              content: "Yes, we offer both valet and self-parking options. Valet parking is $35 per night, and self-parking is $25 per night for hotel guests."
            },
            {
              id: "5",
              title: "Do you have a fitness center and spa?",
              content: "Our hotel features a state-of-the-art fitness center open 24/7 and a full-service spa offering treatments, massages, and wellness programs."
            },
            {
              id: "6",
              title: "What is your cancellation policy?",
              content: "Reservations can be cancelled up to 24 hours before arrival without penalty. Cancellations within 24 hours will incur a one-night charge."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          title="Ready to Experience Luxury?"
          description="Contact our reservation team or subscribe to receive exclusive offers and updates about The Azure Hotel."
          tagIcon={Phone}
          inputPlaceholder="Enter your email address"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive promotional emails. You can unsubscribe at any time."
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Hotel reception lobby"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="The Azure Hotel"
          columns={[
            {
              items: [
                {
                  label: "Rooms & Suites",
                  href: "rooms"
                },
                {
                  label: "Amenities",
                  href: "amenities"
                },
                {
                  label: "Dining",
                  href: "dining"
                }
              ]
            },
            {
              items: [
                {
                  label: "Special Offers",
                  href: "offers"
                },
                {
                  label: "Events",
                  href: "events"
                },
                {
                  label: "Wedding Services",
                  href: "weddings"
                }
              ]
            },
            {
              items: [
                {
                  label: "Contact Us",
                  href: "contact"
                },
                {
                  label: "Reservations",
                  href: "https://booking.example.com"
                },
                {
                  label: "Concierge",
                  href: "concierge"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}