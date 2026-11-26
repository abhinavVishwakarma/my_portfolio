import React from 'react';
import Link from 'next/link';
import { IoClose } from 'react-icons/io5';
import '../../style/navbar.css';

const NavSlider = ({ isOpen, onClose }) => {
  return (
    <>
      <aside className={`navslider ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="navslider-header">
          <button className="navslider-close" onClick={onClose} aria-label="Close menu">
            <IoClose size={24} />
          </button>
        </div>

        <nav className="navslider-body">
          <Link href="/home" onClick={onClose} className="navslider-link">Home</Link>
          <Link href="/about" onClick={onClose} className="navslider-link">About</Link>
          <Link href="/work" onClick={onClose} className="navslider-link">Work</Link>
          <Link href="/contact" onClick={onClose} className="navslider-link">Contact</Link>
        </nav>
      </aside>

      <div
        className={`navslider-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
    </>
  );
};

export default NavSlider;