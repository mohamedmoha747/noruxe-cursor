const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const MenuItem = require('../models/MenuItem');

dotenv.config({ path: path.join(__dirname, '../.env') });

const sampleMenuItems = [
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella cheese, and fresh basil',
    price: 299,
    category: 'Pizza',
    isAvailable: true
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Delicious pizza topped with pepperoni and mozzarella cheese',
    price: 349,
    category: 'Pizza',
    isAvailable: true
  },
  {
    name: 'Chicken Burger',
    description: 'Juicy grilled chicken patty with fresh vegetables and special sauce',
    price: 199,
    category: 'Burgers',
    isAvailable: true
  },
  {
    name: 'Veg Burger',
    description: 'Crispy vegetable patty with fresh lettuce, tomato, and mayo',
    price: 149,
    category: 'Burgers',
    isAvailable: true
  },
  {
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice cooked with tender chicken and aromatic spices',
    price: 249,
    category: 'Main Course',
    isAvailable: true
  },
  {
    name: 'Veg Biryani',
    description: 'Flavorful basmati rice with mixed vegetables and spices',
    price: 199,
    category: 'Main Course',
    isAvailable: true
  },
  {
    name: 'Butter Chicken',
    description: 'Creamy tomato-based curry with tender chicken pieces',
    price: 279,
    category: 'Main Course',
    isAvailable: true
  },
  {
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese grilled to perfection',
    price: 229,
    category: 'Appetizers',
    isAvailable: true
  },
  {
    name: 'Chicken Wings',
    description: 'Spicy fried chicken wings served with dipping sauce',
    price: 249,
    category: 'Appetizers',
    isAvailable: true
  },
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with caesar dressing and croutons',
    price: 179,
    category: 'Salads',
    isAvailable: true
  },
  {
    name: 'Chocolate Brownie',
    description: 'Warm chocolate brownie served with vanilla ice cream',
    price: 149,
    category: 'Desserts',
    isAvailable: true
  },
  {
    name: 'Ice Cream Sundae',
    description: 'Vanilla ice cream with chocolate sauce and nuts',
    price: 129,
    category: 'Desserts',
    isAvailable: true
  },
  {
    name: 'Coca Cola',
    description: 'Chilled soft drink',
    price: 49,
    category: 'Beverages',
    isAvailable: true
  },
  {
    name: 'Fresh Lime Soda',
    description: 'Refreshing lime soda with mint',
    price: 59,
    category: 'Beverages',
    isAvailable: true
  },
  {
    name: 'Mango Lassi',
    description: 'Sweet mango yogurt drink',
    price: 79,
    category: 'Beverages',
    isAvailable: true
  }
];

async function seedMenu() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/norukkus', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing menu items
    await MenuItem.deleteMany({});
    console.log('Cleared existing menu items');

    // Insert sample menu items
    const insertedItems = await MenuItem.insertMany(sampleMenuItems);
    console.log(`Successfully seeded ${insertedItems.length} menu items`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding menu:', error);
    process.exit(1);
  }
}

seedMenu();
