// Starter catalogue. Photos are free-to-use pictures from Unsplash and show the kind of
// item, not one exact Amazon listing. Replace each link with your own product link.
import { slugify } from "../lib/utils.js";

const photo = (id) => `https://images.unsplash.com/photo-${id}?w=900&h=675&fit=crop&q=80`;

// [category, title, search words, photo id, description]
const ITEMS = [
  ["Home & Kitchen", "Stainless Steel Stovetop Kettle", "stainless steel stovetop kettle", "1594213114663-d94db9b17125", "A simple kettle for tea and coffee. Check the capacity and whether it works on your type of stove."],
  ["Tech & Audio", "Wireless Over-Ear Headphones", "wireless over ear headphones", "1505740420928-5e560c06d30e", "Cable-free listening with padded ear cups. Compare battery life, weight and noise cancelling."],
  ["Health & Fitness", "Non-Slip Yoga Mat", "non slip yoga mat", "1763004871583-4183d64096b1", "A cushioned mat for yoga and floor exercise. Look at thickness and grip."],
  ["Outdoors & Travel", "Everyday Travel Backpack", "travel backpack", "1622560480605-d83c853bc5c3", "A compact backpack for commuting and short trips. Check the size against your laptop."],
  ["Everyday Essentials", "Adjustable Desk Lamp", "adjustable desk lamp", "1519219788971-8d9797e0928e", "A swing-arm lamp for reading and study. Check the bulb type and how it mounts."],
  ["Home & Kitchen", "Non-Stick Frying Pan", "non stick frying pan wooden handle", "1592156328697-079f6ee0cfa5", "An everyday pan for eggs, vegetables and more. Check the diameter and stove compatibility."],
  ["Tech & Audio", "Portable Bluetooth Speaker", "portable bluetooth speaker", "1608043152269-423dbba4e7e1", "A take-anywhere speaker. Compare battery life and water resistance."],
  ["Health & Fitness", "Hex Dumbbell Pair", "hex dumbbell pair", "1638536532686-d610adfc8e5c", "Flat-sided weights that stay put on the floor. Choose the weight that suits your training."],
  ["Outdoors & Travel", "Insulated Water Bottle", "insulated water bottle", "1602143407151-7111542de6e8", "A reusable bottle for work, gym and travel. Check the capacity and lid style."],
  ["Everyday Essentials", "Spiral Notebook", "spiral notebook", "1612367980327-7454a7276aa7", "A lay-flat notebook for notes and plans. Compare paper weight and page count."],
  ["Home & Kitchen", "Espresso Coffee Machine", "espresso coffee machine", "1475296204602-08d15839e95f", "Cafe-style coffee at home. Check pump pressure, milk frothing and counter space."],
  ["Tech & Audio", "Slim Wireless Keyboard", "slim wireless keyboard", "1587829741301-dc798b83add3", "A low-profile keyboard for a tidy desk. Check the layout and device support."],
  ["Health & Fitness", "Fitness Smartwatch", "fitness smartwatch", "1660844817855-3ecc7ef21f12", "Tracks activity and shows notifications. Check phone compatibility and battery life."],
  ["Outdoors & Travel", "Dome Camping Tent", "dome camping tent", "1504280390367-361c6d9f38f4", "A shelter for weekends outdoors. Check how many it sleeps and its weather rating."],
  ["Everyday Essentials", "Round Metal Sunglasses", "round metal sunglasses", "1511499767150-a48a237f0083", "A classic round frame. Look for stated UV protection."],
];

export async function loadCatalog(prisma) {
  const categoryIds = new Map();
  for (const name of new Set(ITEMS.map((i) => i[0]))) {
    const slug = slugify(name);
    const category = await prisma.category.upsert({ where: { slug }, update: {}, create: { name, slug } });
    categoryIds.set(name, category.id);
  }
  let added = 0;
  const start = Date.now() - ITEMS.length * 1000;
  for (const [index, [category, title, search, photoId, description]] of ITEMS.entries()) {
    const slug = slugify(title);
    if (await prisma.product.findUnique({ where: { slug } })) continue;
    await prisma.product.create({
      data: {
        title,
        slug,
        description,
        image: photo(photoId),
        affiliateUrl: `https://www.amazon.com/s?k=${encodeURIComponent(search)}`,
        categoryId: categoryIds.get(category),
        // listed order, last item newest, so the home page mixes categories
        createdAt: new Date(start + index * 1000),
      },
    });
    added += 1;
  }
  return added;
}
