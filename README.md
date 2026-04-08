# 🚀 Back-in-Stock Notification System

This project is a simplified event-driven Back-in-Stock notification system built using Shopify webhooks and a Node.js backend.

---

## 📌 Features

- Notify users when an out-of-stock product becomes available  
- Event-driven architecture using Shopify webhooks  
- Variant-level subscription handling  
- Mock email notification system (console-based)  
- Simple and extendable structure  

---

## 🧠 How It Works

1. User subscribes by entering email on an out-of-stock product  
2. Email + variant ID is stored (JSON-based storage)  
3. Shopify triggers webhook on product update  
4. Backend checks inventory status  
5. If product is back in stock → notification is triggered  

---

## 🔗 Webhook Used

- `products/update` (for simplicity)

> Note: In production, `inventory_levels/update` is recommended for accurate stock tracking.

---

## 🛠️ Tech Stack

- Node.js  
- Express.js  
- Shopify Webhooks  
- LocalTunnel / Cloudflare Tunnel  

---

## 📂 Project Structure
