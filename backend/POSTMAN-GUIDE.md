# تجربة الـ API على Postman بإيدك (خطوة بخطوة)

> لو عملت Import للـ collection، كل ده مكتوب جاهز جوه، مش محتاج تكتب حاجة. الملف ده لو عايز تعملهم بإيدك.

## إزاي تعمل أي request
1. اضغط **+** (New request).
2. اختار الـ **Method** (GET / POST / PUT / PATCH / DELETE) واكتب الـ **URL**.
3. لو فيه **Token**: روح تاب **Authorization** ← Type = **Bearer Token** ← الصق الـ token.
4. لو فيه **Body JSON**: تاب **Body** ← **raw** ← اختار **JSON** ← الصق الـ JSON.
5. لو فيه **Body form-data** (للمنتجات): تاب **Body** ← **form-data** ← اكتب كل key و value (الصورة: key اسمه `img` وغير النوع لـ File).
6. اضغط **Send** وقارن بالـ **المتوقع**.

كل الـ URLs بتبدأ بـ `http://localhost:3000/api/v1`

---

## 1) Auth
**Signup**
- POST `/auth/signup`
- Body JSON:
```json
{ "name": "Test User", "email": "user@test.com", "phone": "01111111111", "password": "123456" }
```
- المتوقع: 201 `user created successfully`

**Login user** ← خد الـ `data` (الـ token) واحفظه = **USER_TOKEN**
- POST `/auth/login`
```json
{ "email": "user@test.com", "password": "123456" }
```

**Login admin** ← خد الـ `data` واحفظه = **ADMIN_TOKEN**
- POST `/auth/login`
```json
{ "email": "admin@mystore.com", "password": "123456" }
```

**Login غلط**: نفس اللي فوق بباسورد غلط ← المتوقع 400

## 2) Security
| Request | Token | المتوقع |
|---|---|---|
| GET `/user` | من غير | 401 |
| GET `/user` | USER_TOKEN | 403 |
| GET `/user` | ADMIN_TOKEN | 200 وليستة اليوزرز |

## 3) Categories
**كل الـ categories للأدمن** ← خد `_id` بتاع Men = **MEN_ID**
- GET `/category/admin/all` — ADMIN_TOKEN

**إضافة Subcategory** ← خد `data._id` = **SUB_ID**
- POST `/subcategory` — ADMIN_TOKEN
```json
{ "name": "Shirts", "category": "MEN_ID" }
```
- المتوقع: 201 والـ slug = `men-shirts`

**للـ user**: GET `/category/men` و GET `/subcategory/men-shirts` ← 200

## 4) Products
**إضافة منتج A** ← خد `data._id` = **A_ID** و `data.slug` = **A_SLUG**
- POST `/product` — ADMIN_TOKEN — Body **form-data**:

| key | value |
|---|---|
| name | Blue Shirt |
| desc | cotton shirt |
| price | 1000 |
| stock | 2 |
| season | all |
| category | MEN_ID |
| subcategory | SUB_ID |
| isNewArrival | true |
| img (File) | اختياري |

**إضافة منتج B** ← **B_ID**: نفس اللي فوق بس name = `White Shirt`، price = `500`، stock = `10`، وبدل isNewArrival حط `isBestSeller` = `true`

**إضافة منتج C (صيفي)** ← **C_ID**: name = `Summer Shorts`، price = `300`، stock = `5`، season = `summer`

**للـ user**:
| Request | المتوقع |
|---|---|
| GET `/product` | A فيه `stockLeft: 2`، B فيه `stockLeft: null`، C مش موجود (إحنا شتا)، ومفيش حقل `stock` |
| GET `/product?category=men&subcategory=men-shirts` | المنتجات اللي تحت Shirts |
| GET `/product?search=blue` | A بس |
| GET `/product/new-arrivals` | A |
| GET `/product/best-sellers` | B |
| GET `/product/A_SLUG` | تفاصيل A |
| GET `/product/related/A_SLUG` | B |
| GET `/product/admin/all` + ADMIN_TOKEN | كل المنتجات ومعاها `stock` |

## 5) Cart
**cart الـ guest (من غير login)**
- POST `/cart/check`
```json
{ "items": [ { "productId": "A_ID", "qty": 1, "price": 900 } ] }
```
- المتوقع: `isPriceChanged: true` علشان السعر الحالي 1000

**Merge بعد الـ login** — USER_TOKEN
- POST `/cart/merge`
```json
{ "items": [ { "productId": "A_ID", "qty": 1, "price": 1000 }, { "productId": "B_ID", "qty": 2, "price": 500 } ] }
```

**إضافة للكارت** — USER_TOKEN
- POST `/cart`
```json
{ "productId": "B_ID", "qty": 1 }
```
- المتوقع: B بقى qty = 3

**الأدمن يغير سعر A** — ADMIN_TOKEN
- PUT `/product/A_ID`
```json
{ "price": 1200 }
```
- بعدها GET `/cart` بـ USER_TOKEN ← A فيه `oldPrice: 1000`، `currentPrice: 1200`، `isPriceChanged: true`

**تعديل الكمية**: PUT `/cart/B_ID` — USER_TOKEN — `{ "qty": 3 }`

## 6) Address و Checkout
| Request | Token | Body | المتوقع |
|---|---|---|---|
| POST `/order` | USER_TOKEN | `{}` | 400 `please add an address first` |
| POST `/user/me/address` | USER_TOKEN | `{ "title": "Home", "city": "Cairo", "street": "Tahrir St", "details": "floor 3" }` | 201، خد `_id` من الـ data = **ADDRESS_ID** |
| POST `/order` | USER_TOKEN | `{ "addressId": "ADDRESS_ID" }` | 201، `total: 2700`، خد `_id` = **ORDER_ID** |
| GET `/cart` | USER_TOKEN | | items فاضية |
| GET `/product/A_SLUG` | | | `stockLeft: 1` |
| POST `/cart` | USER_TOKEN | `{ "productId": "A_ID", "qty": 5 }` | 200 (الكارت مش بتحجز) |
| POST `/order` | USER_TOKEN | `{ "addressId": "ADDRESS_ID" }` | 400 `quantity is not enough` |
| DELETE `/cart/A_ID` | USER_TOKEN | | 200 |

## 7) Orders
| Request | Token | Body | المتوقع |
|---|---|---|---|
| GET `/order` | USER_TOKEN | | أوردراتي |
| GET `/order/admin/all?status=Pending` | ADMIN_TOKEN | | الأوردرات الـ Pending |
| PATCH `/order/admin/ORDER_ID/status` | ADMIN_TOKEN | `{ "status": "Shipped" }` | 200 |
| PATCH `/order/ORDER_ID/cancel` | USER_TOKEN | | 400 (مش Pending) |
| PATCH `/order/admin/ORDER_ID/status` | ADMIN_TOKEN | `{ "status": "Pending" }` | 200 (أي ترتيب) |
| PATCH `/order/admin/ORDER_ID/status` | ADMIN_TOKEN | `{ "status": "Lost" }` | 400 invalid status |
| GET `/report/sales?from=2026-01-01&to=2027-12-31` | ADMIN_TOKEN | | `totalSales: 2700` |
| PATCH `/order/ORDER_ID/cancel` | USER_TOKEN | | 200 `Cancelled by User` |
| GET `/product/A_SLUG` | | | `stockLeft: 2` (رجع) |
| GET `/report/sales?...` تاني | ADMIN_TOKEN | | الأوردر الملغي مش متحسب |

الحالات المسموحة: `Pending, Preparing, Shipped, Delivered, Rejected, Cancelled by Admin, Cancelled by User, Refund`

## 8) Testimonials
| Request | Token | Body | المتوقع |
|---|---|---|---|
| POST `/testimonial` | USER_TOKEN | `{ "rank": 5, "message": "great shirt", "product": "A_ID" }` | 201 Pending، خد `_id` = **T_ID** |
| GET `/testimonial?product=A_ID` | | | فاضية |
| PATCH `/testimonial/T_ID/status` | ADMIN_TOKEN | `{ "status": "Accepted" }` | 200 |
| GET `/testimonial?product=A_ID` | | | الريفيو ظهر |

## 9) Contact Us و Dashboard
| Request | Token | Body | المتوقع |
|---|---|---|---|
| POST `/message` | | `{ "name": "Ali", "email": "ali@test.com", "subject": "size", "message": "do you have XL?" }` | 201، خد `_id` = **MSG_ID** |
| GET `/dashboard` | ADMIN_TOKEN | | العدد والبيانات للـ pending orders / testimonials / unseen messages |
| GET `/message?isSeen=false` | ADMIN_TOKEN | | الرسايل اللي ماتقرتش |
| GET `/message/MSG_ID` | ADMIN_TOKEN | | `isSeen: true` |
| PATCH `/message/MSG_ID/status` | ADMIN_TOKEN | `{ "status": "Replied" }` | 200 |

## 10) FAQ / Pages / Social
| Request | Token | Body |
|---|---|---|
| POST `/faq` | ADMIN_TOKEN | `{ "question": "How long is shipping?", "answer": "3-5 days" }` |
| PUT `/faq/FAQ_ID` | ADMIN_TOKEN | `{ "question": "How long is shipping?", "answer": "2-4 days" }` |
| GET `/faq` | | |
| DELETE `/faq/FAQ_ID` | ADMIN_TOKEN | |
| PUT `/page/terms` | ADMIN_TOKEN | `{ "title": "Terms & Conditions", "content": "<p>our terms...</p>" }` |
| GET `/page/terms` | | |
| POST `/social-link` | ADMIN_TOKEN | `{ "name": "facebook", "url": "https://facebook.com/mystore" }` |
| GET `/social-link` | | |

## 11) Soft Delete
| Request | Token | Body | المتوقع |
|---|---|---|---|
| DELETE `/product/C_ID` | ADMIN_TOKEN | | 200 |
| GET `/product/admin/all` | ADMIN_TOKEN | | C مش موجود (بس لسه في الداتابيز بـ `isDeleted: true`، شوفه في Compass) |
| PUT `/category/KIDS_ID` | ADMIN_TOKEN | `{ "isShown": false }` | Kids تختفي من GET `/category` |
| PUT `/category/KIDS_ID` | ADMIN_TOKEN | `{ "isShown": true }` | ترجع تاني |
