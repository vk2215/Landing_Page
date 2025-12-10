import React from "react";

export default function Footer() {
  return (
    <footer
      className="px-6 py-10 bg-white border-t mt-20 text-center text-sm text-gray-600"
      role="contentinfo"
    >
      <p>© {new Date().getFullYear()} NovaLearn. All rights reserved.</p>
      <p className="mt-2">
        <a href="#" className="hover:underline">
          Privacy Policy
        </a>{" "}
        |{" "}
        <a href="#" className="hover:underline">
          Terms of Service
        </a>
      </p>
    </footer>
  );
}
