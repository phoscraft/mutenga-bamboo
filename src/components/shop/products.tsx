import React from 'react';
import { Product } from 'src/types/general';
import { ProductCard } from './productCard';
import { PageHeader, Section } from '../ui';


const products: Product[] = [
  {
    "name": "Mortar and Pestle",
    "price": "$15.00",
    "image": "/images/products/mortar.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20mortar%20and%20pestle"
  },
  {
    "name": "Toothpicks",
    "price": "$21.15",
    "image": "/images/products/toothpic.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20tooth%20pic"
  },
  {
    "name": "Charcoal",
    "price": "$12.00",
    "image": "/images/products/charcoal.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20charcoal"
  },
  {
    "name": "Activated Charcoal",
    "price": "$18.40",
    "image": "/images/products/activated-charcoal.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20activated%20charcoal"
  },
  {
    "name": "Bamboo Shoots",
    "price": "$16.00",
    "image": "/images/products/shoots.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20shoots"
  },
  {
    "name": "Seedlings",
    "price": "$21.15",
    "image": "/images/products/seedlings.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20tooth%20seedlings"
  },
  {
    "name": "Culm",
    "price": "$12.00",
    "image": "/images/products/culm.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20culms"
  },
  {
    "name": "Bamboo Lathe Machine",
    "price": "$12.00",
    "image": null,
    "iframe": "https://www.youtube.com/embed/iRD6ovBfBLw",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20lathe%20machine"
  },
  {
    "name": "Paper",
    "price": "$18.40",
    "image": "/images/products/paper.webp",
    "link": "https://wa.me/263774354222?text=Hello%20Mutenga%20Bamboo%2C%20i%20am%20interested%20in%20bamboo%20paper"
  }
]

export default function Products() {
  return (
    <div id="products">
      <PageHeader eyebrow="Shop" title="Products">
        Made from bamboo in Zimbabwe. Tap Buy Now to order on WhatsApp.
      </PageHeader>
      <Section className="pt-12 lg:pt-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              name={product.name}
              image={product.image}
              iframe={product.iframe}
              price={product.price}
              link={product.link}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
