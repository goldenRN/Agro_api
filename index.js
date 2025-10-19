const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// routes
// const authRoute = require('./routes/authRoutes');
const cardRoutes = require('./routes/cardRoutes');
const subCategoryRoutes = require('./routes/subCategoryRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const imageRoutes = require('./routes/image');
const { router: authRoute } = require('./routes/authRoutes');


dotenv.config();

const app = express();

// Middleware
app.use(express.json({ type: 'application/json' }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// app.use('/uploads', express.static('/home/ndc-user/image'));
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoute);
app.use('/api/card', cardRoutes);
app.use('/api/subcategory', subCategoryRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/image', imageRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('API is working!');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
