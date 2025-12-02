import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-body-tertiary py-5 mt-auto border-top">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <span>₿</span> CryptoDash
            </h5>
            <p className="text-muted small mb-0">
              Real-time cryptocurrency tracking and portfolio management.
              Stay updated with the latest crypto market trends.
            </p>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold text-uppercase mb-3">Quick Links</h6>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <Link to="/" className="text-decoration-none text-muted hover-primary transition">
                  Dashboard
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/search" className="text-decoration-none text-muted hover-primary transition">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-uppercase mb-3">Resources</h6>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <a
                  href="https://www.coingecko.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none text-muted hover-primary transition"
                >
                  CoinGecko API
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none text-muted hover-primary transition"
                >
                  GitHub Repository
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold text-uppercase mb-3">Connect</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted fs-5 hover-primary transition" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-muted fs-5 hover-primary transition" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href="#" className="text-muted fs-5 hover-primary transition" aria-label="Discord">
                <i className="bi bi-discord"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="my-4 text-muted" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-muted small mb-0">
              &copy; {currentYear} CryptoDash. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="text-muted small mb-0">
              Data provided by <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer" className="text-decoration-none fw-medium">CoinGecko</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
