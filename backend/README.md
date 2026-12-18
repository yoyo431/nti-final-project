# myStore API (Node.js + Express + MongoDB)

## التشغيل
```
npm install
npm run seed     # مرة واحدة: admin + Men/Women/Kids + صفحات Terms/Privacy/Copyrights
npm run dev
```
- السيرفر: `http://localhost:3000/api/v1/`
- الصور: `http://localhost:3000/files/<imgURL>`
- admin: `admin@mystore.com` / `123456`
- كل response شكله `{ message, data }`
- الـ token بيتبعت في الـ header: `Authorization: Bearer <token>`

## Endpoints
(🔒 = لازم login ، 👑 = admin)

### auth
| | |
|---|---|
| POST `/auth/signup` | `{ name, email, phone, password }` |
| POST `/auth/login` | `{ email, password }` → data = token |

### user
| | |
|---|---|
| GET / PUT `/user/me` 🔒 | البروفايل (PUT: `{ name, phone }`) |
| POST `/user/me/address` 🔒 | `{ title, city, street, details, isDefault }` |
| PUT `/user/me/address/:addressId` 🔒 | تعديل عنوان |
| PATCH `/user/me/address/:addressId/default` 🔒 | يخليه الـ default |
| DELETE `/user/me/address/:addressId` 🔒 | حذف عنوان |
| GET `/user` 👑 ، GET `/user/:id` 👑 | |
| PATCH `/user/:id/role` 👑 | `{ role }` |
| DELETE `/user/:id` 👑 | soft delete |

### category / subcategory
| | |
|---|---|
| GET `/category` | الظاهرة بس |
| GET `/category/:slug` | الـ category + الـ subcategories بتاعتها |
| GET `/category/admin/all` 👑 | |
| POST / PUT `/category/:id` 👑 | form-data: `name, isShown, img` |
| DELETE `/category/:id` 👑 | soft delete |
| GET `/subcategory` ، `/subcategory/:slug` ، `/subcategory/admin/all` 👑 | |
| POST / PUT `/subcategory/:id` 👑 | `{ name, category, isShown }` |
| DELETE `/subcategory/:id` 👑 | soft delete |

### product
| | |
|---|---|
| GET `/product?category=men&subcategory=men-shirts&search=` | المتاح + موسم دلوقتي بس |
| GET `/product/new-arrivals` ، `/product/best-sellers` | اللي الـ admin اختارهم |
| GET `/product/:slug` ، `/product/related/:slug` | |
| GET `/product/admin/all` 👑 | كل البيانات ومعاها الـ stock |
| POST / PUT `/product/:id` 👑 | form-data: `name, desc, price, stock, isAvailable, season(all/winter/summer), category, subcategory, isNewArrival, isBestSeller, img` |
| DELETE `/product/:id` 👑 | soft delete |

للـ user الـ stock مش بيرجع، بدله:
`isOutOfStock` (true لو 0) و `stockLeft` (الرقم لو 3 أو أقل، غير كده null).

### cart
| | |
|---|---|
| POST `/cart/check` | للـ guest: `{ items:[{productId, qty, price}] }` من الـ localStorage → يرجع الأسعار الحالية و isPriceChanged |
| POST `/cart/merge` 🔒 | بعد الـ login: نفس الـ items → تندمج مع الـ cart بتاعته |
| GET `/cart` 🔒 | كل item فيه `oldPrice, currentPrice, isPriceChanged` |
| POST `/cart` 🔒 | `{ productId, qty }` |
| PUT `/cart/:productId` 🔒 | `{ qty }` |
| DELETE `/cart/:productId` 🔒 | |

### order
| | |
|---|---|
| POST `/order` 🔒 | checkout من الـ cart: `{ addressId }` (لو مش موجود بياخد الـ default) |
| GET `/order` 🔒 ، GET `/order/:id` 🔒 | أوردرات الـ user |
| PATCH `/order/:id/cancel` 🔒 | لو لسه Pending |
| GET `/order/admin/all?status=Pending` 👑 | |
| GET `/order/admin/status-list` 👑 ، GET `/order/admin/:id` 👑 | |
| PATCH `/order/admin/:id/status` 👑 | `{ status }` أي حالة من الـ 8 |

### report / dashboard
| | |
|---|---|
| GET `/report/sales?from=2026-01-01&to=2026-01-31` 👑 | بسعر البيع المحفوظ في الأوردر |
| GET `/dashboard` 👑 | Pending Orders + Pending Testimonials + Unseen Messages |

### testimonial / message / faq / page / social-link
| | |
|---|---|
| GET `/testimonial?product=id` | المقبولة بس |
| POST `/testimonial` 🔒 | `{ rank(1-5), message, product? }` → Pending |
| GET `/testimonial/admin/all?status=Pending` 👑 ، PATCH `/testimonial/:id/status` 👑 ، DELETE 👑 | |
| POST `/message` | Contact Us: `{ name, email, phone, subject, message }` |
| GET `/message?isSeen=false` 👑 ، GET `/message/:id` 👑 (بيعلمها seen) ، PATCH `/message/:id/status` 👑 ، DELETE 👑 | |
| GET `/faq` ، POST / PUT / DELETE `/faq/:id` 👑 | |
| GET `/page` ، GET `/page/:slug` ، PUT `/page/:slug` 👑 | slugs: terms / privacy / copyrights |
| GET `/social-link` ، POST / PUT / DELETE `/social-link/:id` 👑 | |
| GET `/setting` ، PUT `/setting` 👑 | form-data: siteName, heroTitle, heroText, heroButton, footerText, phone, email, address, heroImg (file) |
