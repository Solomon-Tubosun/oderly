import { Header } from "@/components/layout/Header";
import { CategoryTabs } from "@/components/menu/CategoryTabs";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { CartSheet } from "@/components/cart/CartSheet";
import { prisma } from "@/lib/prisma";

async function getMenuData() {
  const categories = await prisma.menuCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  const items = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    include: { category: true },
    orderBy: { sortOrder: "asc" },
  });

  return { categories, items };
}

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const { categories, items } = await getMenuData();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <CartSheet>
        <div />
      </CartSheet>

      <main className="flex-1">
        <section className="relative h-[300px] md:h-[400px] flex items-center justify-center bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 text-center px-4 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
              Delicious Food, <br />
              <span className="text-yellow-300">Delivered to You</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Fresh ingredients, amazing flavors. Order for dine-in or delivery and enjoy
              restaurant-quality meals at home.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                <p className="text-2xl font-bold">500+</p>
                <p className="text-sm text-white/80">Menu Items</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                <p className="text-2xl font-bold">30min</p>
                <p className="text-sm text-white/80">Fast Delivery</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-sm text-white/80">Rating</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-8">
          <CategoryTabs categories={categories} activeCategory={null} onSelectCategory={() => {}} />
        </section>

        <section className="container mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
              <MenuItemCard
                key={item.id}
                item={{
                  id: item.id,
                  categoryId: item.categoryId,
                  name: item.name,
                  description: item.description || undefined,
                  price: item.price,
                  image: item.image || undefined,
                  isAvailable: item.isAvailable,
                  isSpicy: item.isSpicy,
                  isVegetarian: item.isVegetarian,
                  calories: item.calories || undefined,
                  sortOrder: item.sortOrder,
                  createdAt: item.createdAt,
                  updatedAt: item.updatedAt,
                }}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
