"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  shade: string;
};

type BasketItem = Product & {
  quantity: number;
};

const products: Product[] = [
  {
    id: "cushion-heritage-blue",
    name: "Heritage Blue Cushion Cover",
    category: "Cushion Covers",
    price: 18,
    description: "Cotton-rich cushion cover with an Indian heritage-inspired print.",
    shade: "from-[#102d5c] to-[#47708f]",
  },
  {
    id: "table-runner-peach",
    name: "Peach Garden Table Runner",
    category: "Table Runners",
    price: 32,
    description: "A refined runner for calm tablescapes and intimate hosting.",
    shade: "from-[#e8a887] to-[#f4cfb7]",
  },
  {
    id: "table-mats-teal",
    name: "Teal Motif Table Mats",
    category: "Table Mats",
    price: 24,
    description: "Elegant mats with craft-inspired detail for modern dining.",
    shade: "from-[#083f3d] to-[#4b7b71]",
  },
  {
    id: "scarf-cotton-bloom",
    name: "Cotton Bloom Scarf",
    category: "Scarves",
    price: 28,
    description: "Soft cotton styling piece inspired by natural kapaas fibres.",
    shade: "from-[#b88a44] to-[#f3d9a2]",
  },
  {
    id: "pillow-cover-royal",
    name: "Royal Motif Pillow Cover",
    category: "Pillow Covers",
    price: 20,
    description: "A boutique accent piece with quiet colour and timeless charm.",
    shade: "from-[#102d5c] to-[#e8a887]",
  },
  {
    id: "kitchen-set-earth",
    name: "Handcrafted Kitchen Textile Set",
    category: "Home Accessories",
    price: 22,
    description: "Oven mitten and pot holder set with natural handmade warmth.",
    shade: "from-[#7a4e32] to-[#d6aa72]",
  },
];

const storyCards = [
  {
    title: "Kapaas means Cotton",
    copy: "The word comes from Hindi, carrying the softness and simplicity of raw cotton.",
  },
  {
    title: "Made for Slow Homes",
    copy: "Designed for calm corners, warm tables and rooms that feel collected over time.",
  },
  {
    title: "Indian Craft, UK Living",
    copy: "Rooted in textile heritage, styled with a modern British home in mind.",
  },
];

function money(value: number) {
  return `£${value.toFixed(2)}`;
}

export default function Home() {
  const [basket, setBasket] = useState<BasketItem[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem("vibrant-kapaas-basket");

    if (stored) {
      setBasket(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("vibrant-kapaas-basket", JSON.stringify(basket));
  }, [basket]);

  const total = useMemo(
    () => basket.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [basket]
  );

  const itemCount = useMemo(
    () => basket.reduce((sum, item) => sum + item.quantity, 0),
    [basket]
  );

  function addToBasket(product: Product) {
    setBasket((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id: string, change: number) {
    setBasket((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setBasket((current) => current.filter((item) => item.id !== id));
  }

  const orderText = encodeURIComponent(
    `Hello Vibrant Kapaas,\n\nI would like to enquire/order the following items:\n\n${basket
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = ${money(item.price * item.quantity)}`
      )
      .join("\n")}\n\nTotal: ${money(
      total
    )}\n\nPlease share availability, delivery charges and payment details.\n\nThank you.`
  );

  const emailLink = `mailto:vibrantkapaas@gmail.com?subject=Vibrant Kapaas Order Enquiry&body=${orderText}`;
  const whatsappLink = `https://wa.me/?text=${orderText}`;

  return (
    <main className="relative overflow-hidden">
      <nav className="fixed left-1/2 top-4 z-50 w-[92%] max-w-6xl -translate-x-1/2 rounded-full border border-[#b88a44]/25 bg-[#fffaf2]/80 px-5 py-3 shadow-xl shadow-black/5 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#"
            className="text-sm font-semibold tracking-[0.28em] text-[#083f3d]"
          >
            VIBRANT KAPAAS
          </a>

          <div className="hidden items-center gap-8 text-sm text-[#1f1a17]/70 md:flex">
            <a href="#story" className="hover:text-[#083f3d]">
              Story
            </a>
            <a href="#shop" className="hover:text-[#083f3d]">
              Shop
            </a>
            <a href="#craft" className="hover:text-[#083f3d]">
              Craft
            </a>
            <a href="#basket" className="hover:text-[#083f3d]">
              Basket
            </a>
          </div>

          <a
            href="#basket"
            className="flex items-center gap-2 rounded-full bg-[#083f3d] px-4 py-2 text-sm text-white transition hover:bg-[#102d5c]"
          >
            <ShoppingBag size={16} />
            {itemCount}
          </a>
        </div>
      </nav>

      <section className="min-h-screen px-6 pb-20 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b88a44]/30 bg-[#fffaf2]/60 px-4 py-2 text-sm text-[#7a4e32]">
              <Sparkles size={15} />
              Handcrafted Indian textiles for modern UK homes
            </div>

            <h1 className="text-balance max-w-4xl text-5xl leading-[0.95] text-[#083f3d] md:text-7xl lg:text-8xl">
              Rooted in Tradition, Styled for Modern Living.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#1f1a17]/70 md:text-xl">
              Vibrant Kapaas brings cotton-rich Indian craft into calm, elegant
              British homes through cushion covers, table linens, scarves and
              handcrafted textile details.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#shop"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#083f3d] px-7 py-4 text-white shadow-2xl shadow-[#083f3d]/20 transition hover:-translate-y-0.5 hover:bg-[#102d5c]"
              >
                Shop Collection
                <ArrowRight
                  className="transition group-hover:translate-x-1"
                  size={18}
                />
              </a>

              <a
                href="#story"
                className="inline-flex items-center justify-center rounded-full border border-[#b88a44]/40 bg-[#fffaf2]/60 px-7 py-4 text-[#083f3d] transition hover:-translate-y-0.5 hover:bg-white"
              >
                Our Story
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.18, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-[#e8a887]/30 blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-52 w-52 rounded-full bg-[#b88a44]/25 blur-3xl" />

            <div className="luxury-card relative overflow-hidden rounded-[2.5rem] p-5">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#083f3d] via-[#102d5c] to-[#e8a887] p-8">
                <div className="h-full rounded-[1.5rem] border border-white/25 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.35),transparent_18%),radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.2),transparent_20%),linear-gradient(135deg,rgba(255,250,242,0.2),rgba(255,250,242,0.05))] p-7 text-white shadow-2xl">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <p className="text-sm tracking-[0.35em] opacity-80">
                        KAPAAS
                      </p>
                      <h2 className="mt-5 max-w-sm text-4xl leading-tight">
                        Cotton. Colour. Craft.
                      </h2>
                    </div>

                    <div className="rounded-3xl bg-white/15 p-5 backdrop-blur-md">
                      <p className="text-sm leading-6 opacity-90">
                        A boutique textile collection inspired by Indian homes,
                        artisan hands and the softness of natural cotton.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="story" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm font-semibold tracking-[0.35em] text-[#b88a44]">
              WHAT IS KAPAAS?
            </p>
            <h2 className="mt-4 text-4xl text-[#083f3d] md:text-6xl">
              The softness of raw cotton, the soul of Indian craft.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#1f1a17]/70">
              Kapaas means raw cotton. For us, it is more than a fibre. It is a
              memory of Indian homes, hand-finished details, colour stories and
              pieces made to be lived with slowly.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {storyCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="luxury-card rounded-[2rem] p-8"
              >
                <Leaf className="mb-6 text-[#b88a44]" />
                <h3 className="text-2xl text-[#083f3d]">{card.title}</h3>
                <p className="mt-4 leading-7 text-[#1f1a17]/65">{card.copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="shop" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold tracking-[0.35em] text-[#b88a44]">
                FEATURED COLLECTION
              </p>
              <h2 className="mt-4 text-4xl text-[#083f3d] md:text-6xl">
                Quiet luxury for everyday homes.
              </h2>
            </div>
            <p className="max-w-md text-lg leading-8 text-[#1f1a17]/65">
              Add pieces to your basket and send an enquiry by email or
              WhatsApp. Payment gateway can be added later.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.04 }}
                className="group luxury-card overflow-hidden rounded-[2rem] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div
                  className={`aspect-square overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${product.shade} p-6`}
                >
                  <div className="flex h-full items-center justify-center rounded-[1.1rem] border border-white/25 bg-white/15 text-center text-white backdrop-blur-sm">
                    <div>
                      <p className="text-xs tracking-[0.35em] opacity-75">
                        VIBRANT KAPAAS
                      </p>
                      <p className="mt-4 text-2xl">{product.category}</p>
                    </div>
                  </div>
                </div>

                <div className="p-3 pt-6">
                  <p className="text-sm text-[#b88a44]">{product.category}</p>
                  <h3 className="mt-2 text-2xl text-[#083f3d]">
                    {product.name}
                  </h3>
                  <p className="mt-3 min-h-14 leading-7 text-[#1f1a17]/65">
                    {product.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-2xl text-[#1f1a17]">
                      {money(product.price)}
                    </p>
                    <button
                      onClick={() => addToBasket(product)}
                      className="rounded-full bg-[#083f3d] px-5 py-3 text-sm text-white transition hover:bg-[#102d5c]"
                    >
                      Add to Basket
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="craft" className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="luxury-card rounded-[2.5rem] p-8 md:p-12"
          >
            <p className="text-sm font-semibold tracking-[0.35em] text-[#b88a44]">
              CRAFT DETAILS
            </p>
            <h2 className="mt-5 text-4xl text-[#083f3d] md:text-5xl">
              Made to feel collected, not manufactured.
            </h2>
            <p className="mt-6 text-lg leading-8 text-[#1f1a17]/70">
              Every visual detail should feel like fabric, memory and handwork:
              subtle motifs, natural cotton, warm palettes and quiet richness.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              "Cotton-rich textures",
              "Indian motif language",
              "Modern UK styling",
              "Small-batch boutique feel",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="rounded-[2rem] border border-[#b88a44]/20 bg-[#fffaf2]/55 p-8"
              >
                <div className="mb-8 h-12 w-12 rounded-full bg-[#083f3d] p-3 text-white">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl text-[#083f3d]">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="basket" className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="luxury-card rounded-[2.5rem] p-6 md:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold tracking-[0.35em] text-[#b88a44]">
                  YOUR BASKET
                </p>
                <h2 className="mt-4 text-4xl text-[#083f3d] md:text-5xl">
                  Enquire before checkout.
                </h2>
              </div>
              <p className="text-3xl text-[#083f3d]">{money(total)}</p>
            </div>

            <div className="mt-10 space-y-4">
              {basket.length === 0 ? (
                <p className="rounded-3xl border border-dashed border-[#b88a44]/35 p-8 text-center text-[#1f1a17]/60">
                  Your basket is empty. Add your favourite pieces from the
                  collection.
                </p>
              ) : (
                basket.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 rounded-3xl bg-white/45 p-5 md:flex-row md:items-center"
                  >
                    <div>
                      <h3 className="text-xl text-[#083f3d]">{item.name}</h3>
                      <p className="mt-1 text-[#1f1a17]/60">
                        {money(item.price)} each
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => changeQuantity(item.id, -1)}
                        className="rounded-full border border-[#b88a44]/30 p-2"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-6 text-center text-lg">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => changeQuantity(item.id, 1)}
                        className="rounded-full border border-[#b88a44]/30 p-2"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-full bg-[#7a4e32]/10 p-2 text-[#7a4e32]"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={basket.length ? emailLink : undefined}
                className={`inline-flex flex-1 items-center justify-center gap-3 rounded-full px-6 py-4 text-center transition ${
                  basket.length
                    ? "bg-[#083f3d] text-white hover:bg-[#102d5c]"
                    : "pointer-events-none bg-[#1f1a17]/10 text-[#1f1a17]/35"
                }`}
              >
                <Mail size={18} />
                Order by Email
              </a>

              <a
                href={basket.length ? whatsappLink : undefined}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex flex-1 items-center justify-center rounded-full px-6 py-4 text-center transition ${
                  basket.length
                    ? "border border-[#083f3d]/25 bg-white/60 text-[#083f3d] hover:bg-white"
                    : "pointer-events-none bg-[#1f1a17]/10 text-[#1f1a17]/35"
                }`}
              >
                Order by WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold tracking-[0.35em] text-[#b88a44]">
              BRAND JOURNAL
            </p>
            <h2 className="mt-4 text-4xl text-[#083f3d] md:text-5xl">
              Stories for Instagram and beyond.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              "What is Kapaas?",
              "From Cotton to Home",
              "Handmade in India",
              "Styled for UK Homes",
            ].map((title, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.07 }}
                className="aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-[#083f3d] via-[#102d5c] to-[#e8a887] p-5 text-white shadow-2xl shadow-black/10"
              >
                <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-white/25 p-5">
                  <p className="text-xs tracking-[0.3em] opacity-75">
                    VIBRANT KAPAAS
                  </p>
                  <h3 className="text-3xl">{title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#b88a44]/20 px-6 py-12 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl tracking-[0.28em] text-[#083f3d]">
              VIBRANT KAPAAS
            </h2>
            <p className="mt-3 text-[#1f1a17]/60">
              Handcrafted Indian textiles for modern homes.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-[#1f1a17]/65 md:items-end">
            <a href="mailto:vibrantkapaas@gmail.com">
              vibrantkapaas@gmail.com
            </a>
            <p>© 2026 Vibrant Kapaas. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
