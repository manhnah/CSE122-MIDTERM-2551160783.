const products = [
  { name: "Gói Gym Cơ bản", price: 699000 },
  { name: "Gói Yoga Thư giãn", price: 799000 },
  { name: "Gói PT Cá nhân", price: 1990000 },
];
let cart = [];

function money(n) {
  return n.toLocaleString("vi-VN") + " đ";
}

function renderCart() {
  let body = document.getElementById("cartBody"),
    total = 0,
    qty = 0;
  body.innerHTML = "";
  for (let i = 0; i < cart.length; i++) {
    let item = cart[i],
      sum = item.price * item.qty;
    total += sum;
    qty += item.qty;
    body.innerHTML +=
      "<tr><td>" +
      item.name +
      "</td><td>" +
      money(item.price) +
      "</td><td><button onclick='changeQty(" +
      i +
      ",-1)'>-</button> " +
      item.qty +
      " <button onclick='changeQty(" +
      i +
      ",1)'>+</button></td><td>" +
      money(sum) +
      "</td><td><button onclick='cart.splice(" +
      i +
      ",1);renderCart()'>Xóa</button></td></tr>";
  }
  document.getElementById("cartCount").textContent = qty;
  document.getElementById("cartTotal").textContent = money(total);
}

function changeQty(i, d) {
  if (cart[i].qty + d >= 1) {
    cart[i].qty += d;
    renderCart();
  }
}

let btns = document.querySelectorAll(".btn-add");
for (let i = 0; i < btns.length; i++) {
  btns[i].onclick = function () {
    let p = products[i],
      found = false;
    for (let j = 0; j < cart.length; j++) {
      if (cart[j].name == p.name) {
        cart[j].qty++;
        found = true;
      }
    }
    if (!found) cart.push({ name: p.name, price: p.price, qty: 1 });
    renderCart();
  };
}

document.getElementById("clearCart").onclick = function () {
  cart = [];
  renderCart();
};

document.getElementById("registerForm").onsubmit = function (e) {
  e.preventDefault();
  let name = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let msg = document.getElementById("formMessage");

  msg.style.color = "red";
  if (!cart.length) msg.textContent = "Chọn ít nhất 1 gói!";
  else if (!name) msg.textContent = "Nhập họ tên!";
  else if (!email.includes("@") || !email.includes("."))
    msg.textContent = "Email không hợp lệ!";
  else if (phone.length != 10 || isNaN(phone))
    msg.textContent = "SĐT phải đủ 10 số!";
  else {
    msg.textContent = "Đăng ký thành công! Cảm ơn " + name;
    msg.style.color = "green";
    this.reset();
  }
};
