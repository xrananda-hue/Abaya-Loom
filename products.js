// ===== শুধু এই ফাইলটা বদলালেই হবে =====

// web3forms.com থেকে পাওয়া Access Key নিচের কোটেশনের ভেতরে বসান
const WEB3FORMS_KEY = "YOUR_ACCESS_KEY_HERE";

// প্রোডাক্ট যোগ করতে একটা লাইন কপি করে নিচে পেস্ট করুন।
// price: 0 থাকলে "দাম জানতে মেসেজ করুন" দেখাবে।
// image: ছবি GitHub-এ আপলোড করে ঠিক সেই ফাইলের নাম লিখুন।
const PRODUCTS = [
  { name: "Noor Classic Borka",   cat: "Borka", price: 0, image: "p1.jpg" },
  { name: "Zari Embroidery Borka",cat: "Borka", price: 0, image: "p2.jpg" },
  { name: "Safa Umbrella Borka",  cat: "Borka", price: 0, image: "p3.jpg" },
  { name: "Aria Open Abaya",      cat: "Abaya", price: 0, image: "p4.jpg" },
  { name: "Dubai Cherry Abaya",   cat: "Abaya", price: 0, image: "p5.jpg" },
  { name: "Pearl Kaftan Abaya",   cat: "Abaya", price: 0, image: "p6.jpg" },
  { name: "Silk Hijab",           cat: "Hijab", price: 0, image: "p7.jpg" },
  { name: "Premium Niqab",        cat: "Hijab", price: 0, image: "p8.jpg" },
];

const priceText = p => p.price > 0 ? "৳ " + p.price.toLocaleString("en-IN") : "দাম জানতে মেসেজ করুন";

// scroll animation
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { threshold: 0.08 });
const watch = () => document.querySelectorAll(".reveal:not(.show)").forEach(el => io.observe(el));
watch();
