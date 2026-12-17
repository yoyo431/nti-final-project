const categories = [
    { name: 'Men', img: 'photo-1574180566232-aaad1b5b8450' },
    { name: 'Women', img: 'photo-1614786269829-d24616faf56d' },
    { name: 'Kids', img: 'photo-1519238263530-99bdd11df2ea' }
];
const subcategories = [
    { name: 'Shirts', category: 'Men' },
    { name: 'T-Shirts', category: 'Men' },
    { name: 'Jeans', category: 'Men' },
    { name: 'Jackets', category: 'Men' },
    { name: 'Sweaters', category: 'Men' },
    { name: 'Dresses', category: 'Women' },
    { name: 'Blouses', category: 'Women' },
    { name: 'Jeans', category: 'Women' },
    { name: 'Coats', category: 'Women' },
    { name: 'T-Shirts', category: 'Kids' },
    { name: 'Hoodies', category: 'Kids' },
    { name: 'Jackets', category: 'Kids' },
    { name: 'Jeans', category: 'Kids' }
];
const products = [
    { name: 'Blue Pattern Shirt', category: 'Men', subcategory: 'Shirts', price: 850, stock: 15, season: 'all', isNewArrival: true, img: 'photo-1596755094514-f87e34085b2c', desc: 'Blue button-down shirt with a small heart pattern, 100% cotton.' },
    { name: 'White Oxford Shirt', category: 'Men', subcategory: 'Shirts', price: 750, stock: 2, season: 'all', isBestSeller: true, img: 'photo-1602810318383-e386cc2a3ccf', desc: 'Classic white oxford shirt that fits every occasion.' },
    { name: 'Sport Polo Shirt', category: 'Men', subcategory: 'Shirts', price: 600, stock: 0, season: 'all', img: 'photo-1602810320073-1230c46d89d4', desc: 'Black and orange sport polo shirt.' },
    { name: 'White Crew Neck T-Shirt', category: 'Men', subcategory: 'T-Shirts', price: 300, stock: 40, season: 'all', isBestSeller: true, img: 'photo-1581655353564-df123a1eb820', desc: 'Basic white crew neck t-shirt, soft cotton.' },
    { name: 'Basic Tees Pack', category: 'Men', subcategory: 'T-Shirts', price: 650, stock: 20, season: 'all', img: 'photo-1562157873-818bc0726f68', desc: 'Pack of colorful basic t-shirts.' },
    { name: 'Summer White Tee', category: 'Men', subcategory: 'T-Shirts', price: 280, stock: 30, season: 'summer', img: 'photo-1622445275463-afa2ab738c34', desc: 'Light summer t-shirt.' },
    { name: 'Classic Blue Jeans', category: 'Men', subcategory: 'Jeans', price: 900, stock: 25, season: 'all', isBestSeller: true, img: 'photo-1602293589930-45aad59ba3ab', desc: 'Regular fit blue denim jeans.' },
    { name: 'Slim Fit Jeans', category: 'Men', subcategory: 'Jeans', price: 950, stock: 3, season: 'all', img: 'photo-1714143136372-ddaf8b606da7', desc: 'Slim fit stretch jeans.' },
    { name: 'Denim Jacket', category: 'Men', subcategory: 'Jackets', price: 1400, stock: 10, season: 'winter', isNewArrival: true, img: 'photo-1611312449408-fcece27cdbb7', desc: 'Blue denim button up jacket.' },
    { name: 'Black Leather Jacket', category: 'Men', subcategory: 'Jackets', price: 2800, stock: 5, season: 'winter', isNewArrival: true, img: 'photo-1675877879221-871aa9f7c314', desc: 'Genuine black leather jacket.' },
    { name: 'Brown Zip Hoodie', category: 'Men', subcategory: 'Jackets', price: 800, stock: 12, season: 'winter', img: 'photo-1548883354-94bcfe321cbb', desc: 'Warm brown full-zip hoodie.' },
    { name: 'Red Knit Sweater', category: 'Men', subcategory: 'Sweaters', price: 950, stock: 18, season: 'winter', isBestSeller: true, img: 'photo-1642886512785-b5fee9faad7f', desc: 'Red knitted sweater for cold days.' },
    { name: 'Grey Wool Sweater', category: 'Men', subcategory: 'Sweaters', price: 1100, stock: 1, season: 'winter', img: 'photo-1599032909736-0155c1d43a6c', desc: 'Grey wool sweater.' },
    { name: 'Floral Long Dress', category: 'Women', subcategory: 'Dresses', price: 1300, stock: 8, season: 'all', isNewArrival: true, img: 'photo-1616313253719-c46514cddee1', desc: 'Black and white floral long sleeve dress.' },
    { name: 'Red Evening Dress', category: 'Women', subcategory: 'Dresses', price: 1800, stock: 2, season: 'all', isBestSeller: true, img: 'photo-1783881210991-fe3c3c5759cd', desc: 'Elegant red dress for special nights.' },
    { name: 'Patterned Kaftan Dress', category: 'Women', subcategory: 'Dresses', price: 1100, stock: 10, season: 'summer', img: 'photo-1753192108753-81be0db2f7fe', desc: 'Flowing patterned kaftan for summer.' },
    { name: 'Striped Blouse', category: 'Women', subcategory: 'Blouses', price: 550, stock: 20, season: 'all', isBestSeller: true, img: 'photo-1584030373081-f37b7bb4fa8e', desc: 'White and black striped long sleeve blouse.' },
    { name: 'White Long Sleeve Blouse', category: 'Women', subcategory: 'Blouses', price: 600, stock: 14, season: 'all', isNewArrival: true, img: 'photo-1608234807905-4466023792f5', desc: 'Simple white blouse.' },
    { name: 'Floral Summer Top', category: 'Women', subcategory: 'Blouses', price: 450, stock: 9, season: 'summer', img: 'photo-1564257631407-4deb1f99d992', desc: 'Light floral top.' },
    { name: 'High Waist Jeans', category: 'Women', subcategory: 'Jeans', price: 950, stock: 16, season: 'all', img: 'photo-1598554747436-c9293d6a588f', desc: 'High waist blue jeans.' },
    { name: 'Denim Collection', category: 'Women', subcategory: 'Jeans', price: 1000, stock: 0, season: 'all', img: 'photo-1542272604-787c3835535d', desc: 'Denim bottoms in assorted colors.' },
    { name: 'Brown Wool Coat', category: 'Women', subcategory: 'Coats', price: 2400, stock: 6, season: 'winter', isBestSeller: true, img: 'photo-1539533113208-f6df8cc8b543', desc: 'Brown single-breasted wool coat.' },
    { name: 'White Winter Coat', category: 'Women', subcategory: 'Coats', price: 2200, stock: 7, season: 'winter', isNewArrival: true, img: 'photo-1632149877166-f75d49000351', desc: 'White long winter coat.' },
    { name: 'Classic Trench Coat', category: 'Women', subcategory: 'Coats', price: 2600, stock: 3, season: 'winter', img: 'photo-1633821879282-0c4e91f96232', desc: 'Beige classic trench coat.' },
    { name: 'Yellow Coat', category: 'Women', subcategory: 'Coats', price: 2000, stock: 5, season: 'winter', img: 'photo-1585215173785-7f3c2252c25a', desc: 'Bright yellow coat for snowy days.' },
    { name: 'Kids Red T-Shirt', category: 'Kids', subcategory: 'T-Shirts', price: 200, stock: 30, season: 'all', isBestSeller: true, img: 'photo-1563773617060-f29607ce70a1', desc: 'Red cotton t-shirt for boys.' },
    { name: 'Kids White T-Shirt', category: 'Kids', subcategory: 'T-Shirts', price: 180, stock: 25, season: 'all', img: 'photo-1622290291468-a28f7a7dc6a8', desc: 'Basic white t-shirt.' },
    { name: 'Kids Beach T-Shirt', category: 'Kids', subcategory: 'T-Shirts', price: 220, stock: 15, season: 'summer', img: 'photo-1627859774205-83c1279a6382', desc: 'Blue t-shirt for summer.' },
    { name: 'Kids Smiley Sweatshirt', category: 'Kids', subcategory: 'Hoodies', price: 450, stock: 12, season: 'winter', isNewArrival: true, img: 'photo-1678354787621-c16724e8bc5d', desc: 'Sweatshirt with a smiley face.' },
    { name: 'Kids Grey Hoodie', category: 'Kids', subcategory: 'Hoodies', price: 420, stock: 10, season: 'winter', img: 'photo-1528072418361-06c8a41310d7', desc: 'Soft grey hoodie.' },
    { name: 'Kids Light Blue Hoodie', category: 'Kids', subcategory: 'Hoodies', price: 430, stock: 2, season: 'winter', img: 'photo-1775836214324-843581b270ee', desc: 'Light blue hoodie for girls.' },
    { name: 'Kids Red Winter Coat', category: 'Kids', subcategory: 'Jackets', price: 900, stock: 8, season: 'winter', isBestSeller: true, img: 'photo-1662787271649-8843cc38454a', desc: 'Warm red coat for the snow.' },
    { name: 'Kids Puffer Coat', category: 'Kids', subcategory: 'Jackets', price: 950, stock: 6, season: 'winter', isNewArrival: true, img: 'photo-1770996869979-7d20bd6b28e7', desc: 'Light and warm puffer coat.' },
    { name: 'Kids Blue Jeans', category: 'Kids', subcategory: 'Jeans', price: 400, stock: 20, season: 'all', img: 'photo-1605518215584-5ba74df5dfd8', desc: 'Comfortable blue jeans for kids.' }
];
const faqs = [
    { question: 'How long does shipping take?', answer: 'Orders are delivered within 3 to 5 working days inside Egypt.' },
    { question: 'How much is the shipping fee?', answer: 'Shipping is free for orders over 1000 EGP, otherwise it is 50 EGP.' },
    { question: 'Can I cancel my order?', answer: 'Yes, you can cancel your order from My Orders page as long as it is still Pending.' },
    { question: 'Can I return a product?', answer: 'Yes, you can return any product within 14 days if it is not used. Contact us and we will help you.' },
    { question: 'What payment methods do you accept?', answer: 'Currently we accept cash on delivery.' }
];
const pages = [
    { slug: 'terms', title: 'Terms & Conditions', content: '<h3>Orders</h3><p>All orders are subject to product availability. The price you pay is the price shown at checkout.</p><h3>Returns</h3><p>Products can be returned within 14 days in their original condition.</p><h3>Accounts</h3><p>You are responsible for keeping your account password safe.</p>' },
    { slug: 'privacy', title: 'Privacy', content: '<p>We only collect the data needed to deliver your orders: your name, email, phone number and addresses.</p><p>We never share your data with anyone outside My Store.</p>' },
    { slug: 'copyrights', title: 'Copyrights', content: '<p>© 2026 My Store. All rights reserved.</p><p>Product photos are from Unsplash.</p>' }
];
const socialLinks = [
    { name: 'facebook', url: 'https://facebook.com' },
    { name: 'instagram', url: 'https://instagram.com' },
    { name: 'tiktok', url: 'https://tiktok.com' }
];
const testimonials = [
    { product: 'White Oxford Shirt', rank: 5, message: 'Great quality and the size was perfect.' },
    { product: 'Brown Wool Coat', rank: 5, message: 'Very warm and elegant, I loved it.' },
    { product: 'Kids Red Winter Coat', rank: 4, message: 'My son loves it, delivery was fast.' },
    { product: null, rank: 5, message: 'Best online clothes store, the delivery was on time.' }
];
module.exports = { categories, subcategories, products, faqs, pages, socialLinks, testimonials };
