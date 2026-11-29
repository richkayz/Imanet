import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/site-data";
import { ContactBand, PageIntro, ProductCard } from "./shared";

export function ProductsPage() {
  const [category, setCategory] = useState("All products");
  const [search, setSearch] = useState("");
  const visible = products.filter(
    (product) =>
      (category === "All products" || product.category === category) &&
      `${product.name} ${product.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageIntro label="Products" title="Made to make an impression.">
        Explore print essentials, beautiful packaging and branded merchandise. Choose your favourite
        and let’s make it yours.
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="category-tabs" aria-label="Product categories">
              {["All products", "Printing", "Packaging", "Merchandise"].map((item) => (
                <Button
                  key={item}
                  variant={category === item ? "default" : "secondary"}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
            <label className="search-field">
              <Search />
              <input
                aria-label="Search products"
                placeholder="Find your next great print…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
          <div className="products-grid catalogue-grid">
            {visible.map((product) => (
              <ProductCard key={product.name} product={product} detailed />
            ))}
          </div>
          {visible.length === 0 && (
            <div className="empty-state">
              <p>No products match your search.</p>
              <Button
                variant="link"
                onClick={() => {
                  setSearch("");
                  setCategory("All products");
                }}
              >
                View all products
              </Button>
            </div>
          )}
          <p className="form-demo-note mt-7">
            Illustrative product imagery. Every project is quoted individually in UGX.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
