const products = [
  { id: 1, name: "Tai nghe không dây", category: "Âm thanh", price: 890000 },
  { id: 2, name: "Bàn phím cơ", category: "Phụ kiện máy tính", price: 1250000 },
  { id: 3, name: "Chuột gaming", category: "Phụ kiện máy tính", price: 550000 },
  { id: 4, name: "Màn hình 24 inch", category: "Màn hình", price: 3490000 },
  { id: 5, name: "Webcam Full HD", category: "Phụ kiện máy tính", price: 720000 },
  { id: 6, name: "Loa Bluetooth", category: "Âm thanh", price: 640000 }
];

const normalize = (s) =>
  String(s)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

const index = products.map((p) => ({ product: p, key: normalize(p.name) }));

const fmt = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
const $list = document.getElementById("list");
const $error = document.getElementById("error");
const $count = document.getElementById("count");
const $q = document.getElementById("q");

function render(items) {
  const frag = document.createDocumentFragment();
  for (const p of items) {
    const card = document.createElement("article");
    card.className = "card";

    const cat = document.createElement("span");
    cat.className = "cat";
    cat.textContent = p.category;

    const h = document.createElement("h2");
    h.textContent = p.name;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = fmt.format(p.price);

    card.append(cat, h, price);
    frag.appendChild(card);
  }
  $list.replaceChildren(frag);
}

function search(raw) {
  const q = normalize(raw.slice(0, 100));
  const matched = q
    ? index.filter((e) => e.key.includes(q)).map((e) => e.product)
    : products;

  if (matched.length === 0) {
    const shown = raw.trim().slice(0, 40);
    $error.textContent = "Không tìm thấy sản phẩm nào khớp với “" + shown + "”. Hãy thử từ khóa khác.";
    $error.hidden = false;
    $count.textContent = "";
    render([]);
    return;
  }

  $error.hidden = true;
  $count.textContent = "Hiển thị " + matched.length + "/" + products.length + " sản phẩm";
  render(matched);
}

let timer;
$q.addEventListener("input", () => {
  clearTimeout(timer);
  timer = setTimeout(() => search($q.value), 150);
});

document.getElementById("clear").addEventListener("click", () => {
  $q.value = "";
  search("");
  $q.focus();
});

search("");