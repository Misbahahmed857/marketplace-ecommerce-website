import Hero from "@/components/Hero";
import Brands from "@/components/Brands";
import ProductSection from "@/components/ProductSection";
import CategoryGrid from "@/components/CategoryGrid";
import Testimonials from "@/components/Testimonials";
import { products } from "@/data/products";

export default function Home() {
  const newArrivals = products.filter((p) => p.isNew);
  const topSelling = products.filter((p) => p.isTopSelling);

  return (
    <main>
      <Hero />
      <Brands />
      <ProductSection
        title="New Arrivals"
        subtitle="Check out the latest additions to our collection."
        products={newArrivals}
        showViewAll
      />
      <ProductSection
        title="Top Selling"
        subtitle="Our most popular products, loved by customers."
        products={topSelling}
        showViewAll
      />
      <CategoryGrid />
      <Testimonials />
    </main>
  );
}
