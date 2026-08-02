import React from "react";

const Footer = () => {
  return (
    <footer className="footer sm:footer-horizontal footer-center bg-transparent text-base-content shadow-white rounded-lg m-2">
      <aside className="flex flex-col gap-2 text-lg font-semibold">
        <p>Made with ❤️ </p>
        <p>Copyright © {new Date().getFullYear()} - All right reserved.</p>
      </aside>
    </footer>
  );
};

export default Footer;
