import { Header } from "@/components/layout/Header";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="relative h-[300px] flex items-center justify-center bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Oderly</h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Bringing restaurant-quality meals to your table, whether you dine in or get them delivered.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card rounded-2xl border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🍽️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Ingredients</h3>
              <p className="text-muted-foreground">
                We source only the freshest, highest-quality ingredients for every dish we serve.
              </p>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Service</h3>
              <p className="text-muted-foreground">
                From order to delivery in 30 minutes or less. Fresh, hot, and ready when you are.
              </p>
            </div>
            <div className="text-center p-8 bg-card rounded-2xl border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💯</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Customer First</h3>
              <p className="text-muted-foreground">
                Your satisfaction is our priority. Easy ordering, secure payments, and excellent support.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
