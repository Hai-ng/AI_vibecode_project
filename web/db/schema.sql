-- Tiền: số nguyên VND. Thời gian: mili giây kể từ 1970 (UTC).
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN('customer','staff','admin')), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reset_tokens(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS addresses(
  id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL, is_default INTEGER NOT NULL DEFAULT 0);

CREATE TABLE IF NOT EXISTS categories(id TEXT PRIMARY KEY, name TEXT NOT NULL, art TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS products(
  id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL, search TEXT NOT NULL, brand TEXT NOT NULL,
  category_id TEXT NOT NULL REFERENCES categories(id), price INTEGER NOT NULL CHECK(price>=0), old_price INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '', hot INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
  art TEXT NOT NULL, color_a TEXT NOT NULL, color_b TEXT NOT NULL, image TEXT,
  balance TEXT, stiffness TEXT, tension REAL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS variants(
  id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id), sku TEXT NOT NULL UNIQUE,
  color TEXT NOT NULL DEFAULT '', weight TEXT NOT NULL DEFAULT '', grip TEXT NOT NULL DEFAULT '', size TEXT NOT NULL DEFAULT '',
  stock INTEGER NOT NULL DEFAULT 0 CHECK(stock>=0), low_stock INTEGER NOT NULL DEFAULT 3);
CREATE INDEX IF NOT EXISTS variants_product ON variants(product_id);
CREATE TABLE IF NOT EXISTS strings(id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, price INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS flash_sales(
  id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id), price INTEGER NOT NULL CHECK(price>0), starts_at INTEGER NOT NULL, ends_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS vouchers(
  code TEXT PRIMARY KEY, kind TEXT NOT NULL CHECK(kind IN('amount','percent')), value INTEGER NOT NULL CHECK(value>0),
  max_discount INTEGER NOT NULL DEFAULT 0, min_order INTEGER NOT NULL DEFAULT 0, usage_limit INTEGER NOT NULL DEFAULT 0, used INTEGER NOT NULL DEFAULT 0,
  starts_at INTEGER NOT NULL, ends_at INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1);

CREATE TABLE IF NOT EXISTS carts(id TEXT PRIMARY KEY, voucher_code TEXT, updated_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS cart_items(
  id INTEGER PRIMARY KEY, cart_id TEXT NOT NULL REFERENCES carts(id) ON DELETE CASCADE, variant_id INTEGER NOT NULL REFERENCES variants(id),
  qty INTEGER NOT NULL CHECK(qty>0), string_id INTEGER REFERENCES strings(id), tension REAL, wrap INTEGER NOT NULL DEFAULT 0, logo INTEGER NOT NULL DEFAULT 0);

CREATE TABLE IF NOT EXISTS orders(
  id INTEGER PRIMARY KEY, code TEXT NOT NULL UNIQUE, token TEXT NOT NULL UNIQUE, user_id INTEGER REFERENCES users(id),
  name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL, address TEXT NOT NULL, note TEXT NOT NULL DEFAULT '',
  ship_method TEXT NOT NULL, ship_fee INTEGER NOT NULL, tracking TEXT NOT NULL DEFAULT '',
  subtotal INTEGER NOT NULL, discount INTEGER NOT NULL DEFAULT 0, voucher_code TEXT, total INTEGER NOT NULL,
  pay_method TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN('pending_payment','pending_transfer','pending_confirm','processing','shipping','completed','cancelled')),
  expires_at INTEGER, transfer_at INTEGER, paid_at INTEGER, completed_at INTEGER, cancel_reason TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS orders_status ON orders(status);
CREATE TABLE IF NOT EXISTS order_items(
  id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id), product_id INTEGER NOT NULL REFERENCES products(id), variant_id INTEGER NOT NULL REFERENCES variants(id),
  name TEXT NOT NULL, variant TEXT NOT NULL, qty INTEGER NOT NULL, unit_price INTEGER NOT NULL,
  string_name TEXT, string_price INTEGER NOT NULL DEFAULT 0, tension REAL, wrap INTEGER NOT NULL DEFAULT 0, logo INTEGER NOT NULL DEFAULT 0,
  string_status TEXT CHECK(string_status IN('waiting','doing','done')));
CREATE INDEX IF NOT EXISTS items_order ON order_items(order_id);
CREATE TABLE IF NOT EXISTS stock_moves(
  id INTEGER PRIMARY KEY, variant_id INTEGER NOT NULL REFERENCES variants(id), qty INTEGER NOT NULL, reason TEXT NOT NULL, user_id INTEGER REFERENCES users(id), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS returns(
  id INTEGER PRIMARY KEY, order_item_id INTEGER NOT NULL UNIQUE REFERENCES order_items(id), user_id INTEGER NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL CHECK(kind IN('exchange','refund')), reason TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'requested' CHECK(status IN('requested','approved','rejected','done')), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS wishlist(user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, product_id INTEGER NOT NULL REFERENCES products(id), PRIMARY KEY(user_id,product_id));
CREATE TABLE IF NOT EXISTS reviews(
  id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id), user_id INTEGER NOT NULL REFERENCES users(id),
  order_item_id INTEGER NOT NULL UNIQUE REFERENCES order_items(id), rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5), body TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS consults(
  id INTEGER PRIMARY KEY, topic TEXT NOT NULL, level TEXT NOT NULL, style TEXT NOT NULL, budget TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, note TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN('new','done')), created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS bookings(
  id INTEGER PRIMARY KEY, store TEXT NOT NULL, at INTEGER NOT NULL, string_name TEXT NOT NULL, tension REAL NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN('new','accepted','waiting','doing','done','rejected')), created_at INTEGER NOT NULL);

-- Ảnh sản phẩm khi chạy trên Turso; chạy bằng file thì ảnh nằm trong data/uploads
CREATE TABLE IF NOT EXISTS images(name TEXT PRIMARY KEY, data BLOB NOT NULL);
DROP VIEW IF EXISTS product_view;
-- cur_price: giá đang bán (có tính flash sale); was_price: giá gạch ngang
CREATE VIEW product_view AS
SELECT q.*, COALESCE(q.sale_price,q.price) cur_price, CASE WHEN q.sale_price IS NOT NULL THEN q.price ELSE q.old_price END was_price FROM(
  SELECT p.*, (SELECT MIN(f.price) FROM flash_sales f WHERE f.product_id=p.id AND f.price<p.price AND f.starts_at<=unixepoch()*1000 AND f.ends_at>unixepoch()*1000) sale_price,
    (SELECT COALESCE(SUM(v.stock),0) FROM variants v WHERE v.product_id=p.id) stock,
    (SELECT AVG(r.rating) FROM reviews r WHERE r.product_id=p.id) rating, (SELECT COUNT(*) FROM reviews r WHERE r.product_id=p.id) review_count
  FROM products p) q;
