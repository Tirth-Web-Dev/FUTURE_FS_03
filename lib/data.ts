export interface Restaurant {
  id: string
  name: string
  cuisine: string
  rating: number
  deliveryTime: number
  priceRange: number
  category: string
  image: string
  discount?: number
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Pizza Paradise",
    cuisine: "Italian, Pizza, Fast Food",
    rating: 4.5,
    deliveryTime: 25,
    priceRange: 2,
    category: "Pizza",
    image: "/delicious-pepperoni-pizza-with-melted-cheese-food-.jpg",
    discount: 20,
  },
  {
    id: "2",
    name: "Biryani House",
    cuisine: "Hyderabadi, Biryani, North Indian",
    rating: 4.7,
    deliveryTime: 35,
    priceRange: 3,
    category: "Biryani",
    image: "/aromatic-chicken-biryani-with-saffron-rice-indian-.jpg",
  },
  {
    id: "3",
    name: "Burger Barn",
    cuisine: "American, Burgers, Fast Food",
    rating: 4.3,
    deliveryTime: 20,
    priceRange: 2,
    category: "Burger",
    image: "/gourmet-beef-burger-with-cheese-bacon-and-fresh-ve.jpg",
    discount: 15,
  },
  {
    id: "4",
    name: "Dragon Wok",
    cuisine: "Chinese, Asian, Noodles",
    rating: 4.4,
    deliveryTime: 30,
    priceRange: 2,
    category: "Chinese",
    image: "/chinese-stir-fry-noodles-with-vegetables-and-sauce.jpg",
  },
  {
    id: "5",
    name: "Spice Garden",
    cuisine: "North Indian, Curry, Tandoor",
    rating: 4.6,
    deliveryTime: 40,
    priceRange: 3,
    category: "Indian",
    image: "/butter-chicken-with-naan-bread-indian-curry-food-p.jpg",
    discount: 30,
  },
  {
    id: "6",
    name: "Sweet Treats",
    cuisine: "Desserts, Ice Cream, Bakery",
    rating: 4.8,
    deliveryTime: 25,
    priceRange: 2,
    category: "Desserts",
    image: "/chocolate-lava-cake-with-ice-cream-dessert-food-ph.jpg",
  },
  {
    id: "7",
    name: "Green Bowl",
    cuisine: "Healthy, Salads, Bowls",
    rating: 4.5,
    deliveryTime: 20,
    priceRange: 3,
    category: "Healthy",
    image: "/fresh-healthy-buddha-bowl-with-quinoa-avocado-vege.jpg",
  },
  {
    id: "8",
    name: "Tandoori Nights",
    cuisine: "Indian, Mughlai, Kebabs",
    rating: 4.4,
    deliveryTime: 35,
    priceRange: 3,
    category: "Indian",
    image: "/tandoori-chicken-platter-with-mint-chutney-indian-.jpg",
    discount: 25,
  },
  {
    id: "9",
    name: "Margherita Magic",
    cuisine: "Italian, Pizza, Pasta",
    rating: 4.6,
    deliveryTime: 30,
    priceRange: 2,
    category: "Pizza",
    image: "/authentic-margherita-pizza-with-fresh-basil-wood-f.jpg",
  },
]
