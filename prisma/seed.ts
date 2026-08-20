import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "./prisma/dev.db" });
const db = new PrismaClient({ adapter });

async function main() {
  const categories = [
    { name: "Appetizers", description: "Start your meal right", sortOrder: 1 },
    { name: "Main Courses", description: "Our signature dishes", sortOrder: 2 },
    { name: "Pasta & Pizza", description: "Italian classics", sortOrder: 3 },
    { name: "Burgers & Sandwiches", description: "Hearty and satisfying", sortOrder: 4 },
    { name: "Sides", description: "Perfect accompaniments", sortOrder: 5 },
    { name: "Desserts", description: "Sweet endings", sortOrder: 6 },
    { name: "Beverages", description: "Refreshing drinks", sortOrder: 7 },
  ];

  for (const category of categories) {
    await db.menuCategory.create({ data: category });
  }

  const appetizers = await db.menuCategory.findFirst({ where: { name: "Appetizers" } });
  const mains = await db.menuCategory.findFirst({ where: { name: "Main Courses" } });
  const pasta = await db.menuCategory.findFirst({ where: { name: "Pasta & Pizza" } });
  const burgers = await db.menuCategory.findFirst({ where: { name: "Burgers & Sandwiches" } });
  const sides = await db.menuCategory.findFirst({ where: { name: "Sides" } });
  const desserts = await db.menuCategory.findFirst({ where: { name: "Desserts" } });
  const beverages = await db.menuCategory.findFirst({ where: { name: "Beverages" } });

  const menuItems = [
    { categoryId: appetizers!.id, name: "Crispy Calamari", description: "Lightly fried squid served with marinara sauce and lemon", price: 12.99, isSpicy: false, isVegetarian: false, calories: 420, sortOrder: 1 },
    { categoryId: appetizers!.id, name: "Bruschetta Trio", description: "Toasted bread with tomato basil, mushroom, and olive tapenade", price: 10.99, isSpicy: false, isVegetarian: true, calories: 320, sortOrder: 2 },
    { categoryId: appetizers!.id, name: "Buffalo Wings", description: "Spicy chicken wings with ranch dressing", price: 14.99, isSpicy: true, isVegetarian: false, calories: 580, sortOrder: 3 },
    { categoryId: appetizers!.id, name: "Mozzarella Sticks", description: "Golden fried mozzarella with marinara dip", price: 9.99, isSpicy: false, isVegetarian: true, calories: 450, sortOrder: 4 },
    { categoryId: mains!.id, name: "Grilled Salmon", description: "Fresh Atlantic salmon with lemon butter sauce and seasonal vegetables", price: 24.99, isSpicy: false, isVegetarian: false, calories: 520, sortOrder: 1 },
    { categoryId: mains!.id, name: "Ribeye Steak", description: "12oz prime ribeye with garlic mashed potatoes and asparagus", price: 34.99, isSpicy: false, isVegetarian: false, calories: 780, sortOrder: 2 },
    { categoryId: mains!.id, name: "Chicken Parmesan", description: "Breaded chicken breast with marinara and melted mozzarella", price: 19.99, isSpicy: false, isVegetarian: false, calories: 650, sortOrder: 3 },
    { categoryId: mains!.id, name: "Vegetable Stir Fry", description: "Fresh seasonal vegetables in a savory ginger soy sauce", price: 16.99, isSpicy: false, isVegetarian: true, calories: 380, sortOrder: 4 },
    { categoryId: pasta!.id, name: "Spaghetti Carbonara", description: "Classic Roman pasta with pancetta, egg, and parmesan", price: 16.99, isSpicy: false, isVegetarian: false, calories: 720, sortOrder: 1 },
    { categoryId: pasta!.id, name: "Margherita Pizza", description: "Fresh mozzarella, tomato sauce, and basil on thin crust", price: 14.99, isSpicy: false, isVegetarian: true, calories: 850, sortOrder: 2 },
    { categoryId: pasta!.id, name: "Pepperoni Pizza", description: "Loaded with pepperoni and melted cheese", price: 16.99, isSpicy: false, isVegetarian: false, calories: 920, sortOrder: 3 },
    { categoryId: pasta!.id, name: "Penne Arrabbiata", description: "Penne pasta in spicy tomato sauce with garlic and chili", price: 14.99, isSpicy: true, isVegetarian: true, calories: 620, sortOrder: 4 },
    { categoryId: burgers!.id, name: "Classic Cheeseburger", description: "Angus beef patty with cheddar, lettuce, tomato, and house sauce", price: 15.99, isSpicy: false, isVegetarian: false, calories: 750, sortOrder: 1 },
    { categoryId: burgers!.id, name: "BBQ Bacon Burger", description: "Smoky BBQ sauce, crispy bacon, and onion rings", price: 17.99, isSpicy: false, isVegetarian: false, calories: 820, sortOrder: 2 },
    { categoryId: burgers!.id, name: "Veggie Burger", description: "House-made plant-based patty with avocado and chipotle mayo", price: 14.99, isSpicy: false, isVegetarian: true, calories: 480, sortOrder: 3 },
    { categoryId: sides!.id, name: "French Fries", description: "Crispy golden fries with sea salt", price: 5.99, isSpicy: false, isVegetarian: true, calories: 380, sortOrder: 1 },
    { categoryId: sides!.id, name: "Onion Rings", description: "Beer-battered onion rings with dipping sauce", price: 7.99, isSpicy: false, isVegetarian: true, calories: 450, sortOrder: 2 },
    { categoryId: sides!.id, name: "Garlic Bread", description: "Toasted bread with garlic butter and herbs", price: 4.99, isSpicy: false, isVegetarian: true, calories: 280, sortOrder: 3 },
    { categoryId: sides!.id, name: "Side Salad", description: "Mixed greens with cherry tomatoes and balsamic vinaigrette", price: 6.99, isSpicy: false, isVegetarian: true, calories: 180, sortOrder: 4 },
    { categoryId: desserts!.id, name: "Tiramisu", description: "Classic Italian dessert with espresso and mascarpone", price: 9.99, isSpicy: false, isVegetarian: true, calories: 420, sortOrder: 1 },
    { categoryId: desserts!.id, name: "Chocolate Lava Cake", description: "Warm chocolate cake with a molten center and vanilla ice cream", price: 11.99, isSpicy: false, isVegetarian: true, calories: 580, sortOrder: 2 },
    { categoryId: desserts!.id, name: "New York Cheesecake", description: "Creamy cheesecake with graham cracker crust and berry compote", price: 8.99, isSpicy: false, isVegetarian: true, calories: 480, sortOrder: 3 },
    { categoryId: beverages!.id, name: "Cola", description: "Classic Coca-Cola", price: 2.99, isSpicy: false, isVegetarian: true, calories: 150, sortOrder: 1 },
    { categoryId: beverages!.id, name: "Fresh Lemonade", description: "House-made lemonade with fresh mint", price: 4.99, isSpicy: false, isVegetarian: true, calories: 120, sortOrder: 2 },
    { categoryId: beverages!.id, name: "Iced Tea", description: "Freshly brewed iced tea, sweet or unsweetened", price: 3.49, isSpicy: false, isVegetarian: true, calories: 90, sortOrder: 3 },
    { categoryId: beverages!.id, name: "Sparkling Water", description: "San Pellegrino sparkling water", price: 3.99, isSpicy: false, isVegetarian: true, calories: 0, sortOrder: 4 },
  ];

  for (const item of menuItems) {
    await db.menuItem.create({ data: item });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
