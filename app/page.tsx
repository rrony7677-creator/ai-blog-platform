import Hero from "@/components/Hero";
import FeaturedBlogs from "@/components/FeaturedBlogs";
import Categories from "@/components/Categories";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import PopularDestinations from "@/components/PopularDestinations";
// import NewsletterCTA from "@/components/NewsletterCTA";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <FeaturedBlogs />
      <Categories />
      <Features />
      <HowItWorks />
      <Stats />
      <PopularDestinations />
      {/* <NewsletterCTA /> */}
    </div>
  );
}

// # {
// #   "name": "Demo User",
// #   "email": "demo@blogplatform.com",
// #   "password": "demo123456"
// # }

// import Hero from "@/components/Hero";


// export default function Home() {
//   return (
//     <div>
//       <Hero></Hero>
//     </div>
//   );
// }
