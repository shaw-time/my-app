// Common links visible to everyone
export const Common = [
  { linkname: "Home", linkurl: "/" },
  { linkname: "Products", linkurl: "/card" },
];

// Guest-only links
export const GuestLink = [
  ...Common,
  { linkname: "Register", linkurl: "/register" },
  { linkname: "Login", linkurl: "/login" },
];

// Logged-in user links
export const LoggedIn = [
  ...Common,
  { linkname: "My Orders", linkurl: "/orders" },
  { linkname: "Cart", linkurl: "/cart" },
  { linkname: "Logout", linkurl: "/logout" },
];

// Admin-only links
export const AdminLink = [
  ...Common,
  { linkname: "Add Product", linkurl: "/admin/add-product" },
  { linkname: "Hide Products", linkurl: "/admin/hide-product" },
  { linkname: "Verify Users", linkurl: "/admin/verify" },
];
