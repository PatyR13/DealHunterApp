const mongoose = require('mongoose');
const Deal = require('./models/Deal');

mongoose.connect('mongodb://localhost/Projekt')
    .then(() => {
        console.log('MONGO CONNECTION OPEN!!!');
    })
    .catch(err => {
        console.log(err);
    });

const seedDeals = [
    {
        title: 'Super Laptop Deal',
        description: 'An amazing discount on a high-end laptop. 50% off!',
        imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
        category: 'Electronics',
        score: 50
    },
    {
        title: 'Free Coffee Coupon',
        description: 'Get a free coffee at any participating store.',
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
        category: 'Food & Drink',
        score: 5
    },
    {
        title: 'Bad Haircut Voucher',
        description: 'Pay full price for a terrible haircut.',
        imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=500',
        category: 'Services',
        score: -20
    },
    {
        title: 'Gaming Headset Sale',
        description: 'Premium wireless gaming headset with noise cancellation. 40% discount!',
        imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500',
        category: 'Electronics',
        score: 35
    },
    {
        title: 'Pizza Night Special',
        description: 'Buy one large pizza, get one free! Valid every Tuesday.',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
        category: 'Food & Drink',
        score: 25
    },
    {
        title: 'Gym Membership Fail',
        description: 'Pay for a full year, use the gym never.',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500',
        category: 'Services',
        score: -15
    },
    {
        title: 'Smartphone Clearance',
        description: 'Last year\'s flagship smartphone at 60% off the original price!',
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
        category: 'Electronics',
        score: 45
    },
    {
        title: 'Book Sale Bonanza',
        description: 'All fiction books 3 for the price of 2. Limited time offer!',
        imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500',
        category: 'Books',
        score: 8
    },
    {
        title: 'Expired Yogurt Deal',
        description: 'Buy expired yogurt at only slightly reduced price.',
        imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
        category: 'Food & Drink',
        score: -25
    },
    {
        title: 'Smart Watch Flash Sale',
        description: 'Top-rated fitness smartwatch with heart rate monitor. Today only!',
        imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        category: 'Electronics',
        score: 40
    },
    {
        title: 'Concert Tickets',
        description: 'Get 20% off tickets to your favorite band\'s upcoming show.',
        imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500',
        category: 'Entertainment',
        score: 15
    },
    {
        title: 'Overpriced Water Bottle',
        description: 'A regular water bottle at 3x the normal price. Very exclusive!',
        imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
        category: 'Home & Garden',
        score: -30
    }
];

const seedDB = async () => {
    await Deal.deleteMany({});
    await Deal.insertMany(seedDeals);
    console.log("Database seeded!");
};

seedDB().then(() => {
    mongoose.connection.close();
});
