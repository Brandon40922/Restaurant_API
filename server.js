// Import packages, initialize an express app, and define the port you will use
const express = require("express");
const logger = require("./middleware/logger");
const { menuItemRules, validateMenuItem } = require("./middleware/validateMenuItem");

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(logger);

// Data for the server
const menuItems = [
  {
    id: 1,
    name: "Classic Burger",
    description: "Beef patty with lettuce, tomato, and cheese on a sesame seed bun",
    price: 12.99,
    category: "entree",
    ingredients: ["beef", "lettuce", "tomato", "cheese", "bun"],
    available: true,
  },
  {
    id: 2,
    name: "Chicken Caesar Salad",
    description:
      "Grilled chicken breast over romaine lettuce with parmesan and croutons",
    price: 11.5,
    category: "entree",
    ingredients: [
      "chicken",
      "romaine lettuce",
      "parmesan cheese",
      "croutons",
      "caesar dressing",
    ],
    available: true,
  },
  {
    id: 3,
    name: "Mozzarella Sticks",
    description: "Crispy breaded mozzarella served with marinara sauce",
    price: 8.99,
    category: "appetizer",
    ingredients: ["mozzarella cheese", "breadcrumbs", "marinara sauce"],
    available: true,
  },
  {
    id: 4,
    name: "Chocolate Lava Cake",
    description:
      "Warm chocolate cake with molten center, served with vanilla ice cream",
    price: 7.99,
    category: "dessert",
    ingredients: ["chocolate", "flour", "eggs", "butter", "vanilla ice cream"],
    available: true,
  },
  {
    id: 5,
    name: "Fresh Lemonade",
    description: "House-made lemonade with fresh lemons and mint",
    price: 3.99,
    category: "beverage",
    ingredients: ["lemons", "sugar", "water", "mint"],
    available: true,
  },
  {
    id: 6,
    name: "Fish and Chips",
    description: "Beer-battered cod with seasoned fries and coleslaw",
    price: 14.99,
    category: "entree",
    ingredients: ["cod", "beer batter", "potatoes", "coleslaw", "tartar sauce"],
    available: false,
  },
];

// Quick test route
app.get("/", (req, res) => {
  res.status(200).send("Tasty Bites API is running!");
});

// =====================
// CRUD: /api/menu
// =====================

// GET /api/menu - Retrieve all menu items
app.get("/api/menu", (req, res) => {
  res.status(200).json(menuItems);
});

// GET /api/menu/:id - Retrieve a specific menu item
app.get("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = menuItems.find((m) => m.id === id);

  if (!item) {
    return res.status(404).json({ error: "Menu item not found" });
  }

  res.status(200).json(item);
});

// POST /api/menu - Add a new menu item
app.post("/api/menu", menuItemRules, validateMenuItem, (req, res) => {

  const newItem = req.body;

  const nextId = menuItems.length
    ? Math.max(...menuItems.map((m) => m.id)) + 1
    : 1;

  const itemToAdd = {
    id: nextId,
    available: true, // default if not provided
    ...newItem,
  };

  menuItems.push(itemToAdd);
  res.status(201).json(itemToAdd);
});

// PUT /api/menu/:id - Update an existing menu item
app.put("/api/menu/:id", menuItemRules, validateMenuItem, (req, res) => {

  const id = Number(req.params.id);
  const index = menuItems.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Menu item not found" });
  }

  menuItems[index] = {
    ...menuItems[index],
    ...req.body,
    id, // ensure id doesn't change
  };

  res.status(200).json(menuItems[index]);
});

// DELETE /api/menu/:id - Remove a menu item
app.delete("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = menuItems.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Menu item not found" });
  }

  const deleted = menuItems.splice(index, 1)[0];
  res.status(200).json({ message: "Menu item deleted", deleted });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

