import Hero from "../components/home/Hero";
import FeaturedPosts from "../components/home/FeaturedPosts";
import Categories from "../components/home/Categories";
import LatestPosts from "../components/home/LatestPosts";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedPosts />
      <Categories />
      <LatestPosts />
      <Newsletter />
    </>
  );
}
