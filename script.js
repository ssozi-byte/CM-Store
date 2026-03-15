// E-Commerce Functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentProductId;

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        alert('Product not found!');
        return;
    }
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Added to cart!');
}

function showProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) {
        alert('Product not found!');
        return;
    }
    currentProductId = id;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalImg').src = product.image;
    new bootstrap.Modal(document.getElementById('productModal')).show();
}

const products = [
// Smartphones
    {id: 1, name: 'iPhone 15 Pro Max', description: 'Titanium design, A17 Pro chip, 48MP camera', price: 'KSH 150,000', image: 'images/watch1.jfif'},
    {id: 2, name: 'Samsung Galaxy S24 Ultra', description: 'S Pen included, 200MP camera, AI features', price: 'KSH 140,000', image: 'images/watch2.jfif'},
    {id: 3, name: 'Google Pixel 8 Pro', description: 'Best camera phone, 7 years updates', price: 'KSH 110,000', image: 'images/watch3.jfif'},

    // Laptops
    {id: 4, name: 'MacBook Air M3', description: '15hr battery, fanless design', price: 'KSH 190,000', image: 'images/laptop1.jfif'},
    {id: 5, name: 'Dell XPS 14', description: 'OLED display, Intel Core Ultra', price: 'KSH 220,000', image: 'images/laptop2.jfif'},
    {id: 6, name: 'HP Spectre x360', description: '2-in-1 convertible, 16GB RAM', price: 'KSH 160,000', image: 'images/laptop3.jfif'},

    // Audio & Accessories
    {id: 7, name: 'Sony WH-1000XM5', description: 'Best noise cancellation, 30hr battery', price: 'KSH 48,000', image: 'images/accesorie1.jfif'},
    {id: 8, name: 'Apple AirPods Pro 2', description: 'Spatial audio, noise cancellation', price: 'KSH 35,000', image: 'images/Accessorie2.jfif'},

    // Fashion & Shoes
    {id: 9, name: 'Nike Air Force 1', description: 'Classic white sneakers', price: 'KSH 15,000', image: 'images/shoe.jfif'},
    {id: 10, name: 'Adidas Yeezy Slide', description: 'Comfort foam slide', price: 'KSH 28,000', image: 'images/shoe2.jfif'},
    
    // Clothing & Jackets
    {id: 11, name: 'Men\'s Puffer Jacket', description: 'Warm winter jacket with hood', price: 'KSH 8,500', image: 'images/puffj1.jfif'},
    {id: 12, name: 'Streetwear Flame Jacket', description: 'Trendy street style jacket', price: 'KSH 6,200', image: 'images/Manfinity Streetrush Heren Winterjas met Lange Mouwen en Street Flame Patroon, Cadeau voor Vriend, Streetwear, Voor de Herfst.jfif'},

    // Jewelry & Luxury
    {id: 13, name: 'Iced Out Jesus Pendant', description: 'Diamond hip hop pendant', price: 'KSH 25,000', image: 'images/chain1.jfif'},
    {id: 14, name: 'Glow Heart Jewelry Set', description: 'Luminous couple necklace set', price: 'KSH 4,800', image: 'images/chain2.jfif'},

    // Watches & Shoes
    {id: 15, name: 'Richard Mille Replica', description: 'Luxury sports watch', price: 'KSH 45,000', image: 'images/Richard mille.jfif'},
    {id: 16, name: 'Classic Leather Shoes', description: 'Formal business oxfords', price: 'KSH 7,500', image: 'images/timber1.jfif'}
];

document.addEventListener('DOMContentLoaded', updateCartCount);
