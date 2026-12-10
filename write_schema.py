part1 = """// Prisma schema for Norex Global Limited
generator client {
  provider = "prisma-client-js"
}
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
enum Role { CUSTOMER ADMIN }
enum Division { SUPERMARKET KITCHEN LIFESTYLE }
enum OrderStatus { PENDING CONFIRMED PROCESSING SHIPPED DELIVERED CANCELLED }
enum PaymentMethod { PAYSTACK FLUTTERWAVE BANK_TRANSFER PAY_ON_DELIVERY }
enum PaymentStatus { PENDING VERIFIED FAILED REJECTED }
enum CouponType { PERCENTAGE FIXED }
model User {
  id            String         @id @default(cuid())
  name          String
  email         String         @unique
  emailVerified DateTime?
  password      String?
  image         String?
  phone         String?
  role          Role           @default(CUSTOMER)
  googleId      String?        @unique
  addresses     Address[]
  orders        Order[]
  reviews       Review[]
  wishlistItems Wishlist[]
  accounts      Account[]
  sessions      Session[]
  notifications Notification[]
  createdAt     DateTime       @default(now())
  updatedAt     DateTime       @updatedAt
  @@map("users")
}
model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@unique([provider, providerAccountId])
  @@map("accounts")
}
model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  @@map("sessions")
}
model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime
  @@unique([identifier, token])
  @@map("verification_tokens")
}
"""
with open('/Users/walex/norexglobal/prisma/schema.prisma', 'w') as f:
    f.write(part1)

part2 = """
model Product {
  id           String      @id @default(cuid())
  name         String
  slug         String      @unique
  description  String      @db.Text
  shortDesc    String?
  price        Decimal     @db.Decimal(10, 2)
  comparePrice Decimal?    @db.Decimal(10, 2)
  images       String[]
  categoryId   String
  isFeatured   Boolean     @default(false)
  isActive     Boolean     @default(true)
  weight       Float?
  tags         String[]
  sku          String?     @unique
  brand        String?
  category     Category    @relation(fields: [categoryId], references: [id])
  inventory    Inventory?
  orderItems   OrderItem[]
  reviews      Review[]
  wishlist     Wishlist[]
  createdAt    DateTime    @default(now())
  updatedAt    DateTime    @updatedAt
  @@index([categoryId])
  @@index([isFeatured])
  @@map("products")
}
model Inventory {
  id                String   @id @default(cuid())
  productId         String   @unique
  quantity          Int      @default(0)
  lowStockThreshold Int      @default(5)
  reserved          Int      @default(0)
  product           Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  lastUpdated       DateTime @default(now()) @updatedAt
  @@map("inventory")
}
model Order {
  id             String      @id @default(cuid())
  orderNumber    String      @unique
  userId         String?
  guestEmail     String?
  guestName      String?
  guestPhone     String?
  status         OrderStatus @default(PENDING)
  subtotal       Decimal     @db.Decimal(10, 2)
  deliveryFee    Decimal     @db.Decimal(10, 2) @default(0)
  discount       Decimal     @db.Decimal(10, 2) @default(0)
  total          Decimal     @db.Decimal(10, 2)
  couponCode     String?
  deliveryNotes  String?
  addressId      String?
  deliveryName   String?
  deliveryPhone  String?
  deliveryStreet String?
  deliveryCity   String?
  deliveryState  String?
  user           User?       @relation(fields: [userId], references: [id])
  address        Address?    @relation(fields: [addressId], references: [id])
  items          OrderItem[]
  payment        Payment?
  createdAt      DateTime    @default(now())
  updatedAt      DateTime    @updatedAt
  @@index([userId])
  @@index([status])
  @@map("orders")
}
model OrderItem {
  id           String  @id @default(cuid())
  orderId      String
  productId    String
  quantity     Int
  price        Decimal @db.Decimal(10, 2)
  productName  String
  productImage String?
  order        Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product      Product @relation(fields: [productId], references: [id])
  @@map("order_items")
}
model Payment {
  id           String        @id @default(cuid())
  orderId      String        @unique
  method       PaymentMethod
  status       PaymentStatus @default(PENDING)
  reference    String?       @unique
  amount       Decimal       @db.Decimal(10, 2)
  proofUrl     String?
  rejectReason String?
  verifiedAt   DateTime?
  verifiedBy   String?
  metadata     Json?
  order        Order         @relation(fields: [orderId], references: [id], onDelete: Cascade)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  @@map("payments")
}
model Coupon {
  id          String     @id @default(cuid())
  code        String     @unique
  type        CouponType
  value       Decimal    @db.Decimal(10, 2)
  minOrder    Decimal?   @db.Decimal(10, 2)
  maxUses     Int?
  usedCount   Int        @default(0)
  expiresAt   DateTime?
  isActive    Boolean    @default(true)
  description String?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  @@map("coupons")
}
model Review {
  id         String   @id @default(cuid())
  userId     String
  productId  String
  rating     Int
  comment    String?  @db.Text
  isVerified Boolean  @default(false)
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  product    Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
  @@unique([userId, productId])
  @@map("reviews")
}
model Wishlist {
  id        String   @id @default(cuid())
  userId    String
  productId String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  product   Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  @@unique([userId, productId])
  @@map("wishlists")
}
model Notification {
  id        String   @id @default(cuid())
  userId    String
  type      String
  title     String
  message   String
  isRead    Boolean  @default(false)
  link      String?
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt DateTime @default(now())
  @@map("notifications")
}
"""
with open('/Users/walex/norexglobal/prisma/schema.prisma', 'a') as f:
    f.write(part2)
print('schema complete')
