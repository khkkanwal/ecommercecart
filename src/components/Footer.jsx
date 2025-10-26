import React from "react";

function Footer() {
  return (
    <footer className="bg-white shadow-inner py-4 mt-10">
      <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
        <p>
          © {new Date().getFullYear()} Mini E-Commerce. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
