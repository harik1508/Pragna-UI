import 'tailwindcss/tailwind.css';
import NavLink from './NavLink';
import './global.css'
import { FaHome } from "react-icons/fa";
import { ShoppingBag } from 'lucide-react';
import { FcAbout } from "react-icons/fc";
import { UserRound } from 'lucide-react';
import { CiLocationArrow1 } from "react-icons/ci";


export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en">
			<head>
				<title>Pragna Corporation</title>
			</head>
			<body>
				<header id="1">
					<div className='logo'>
						<a href="">IQ Note</a>
						</div>
					<nav className='navbar'>
					    <NavLink href="/">
                        <FaHome size={24} className="hover:text-gray-400 cursor-pointer" /></NavLink>
						<NavLink href="/shop" ><ShoppingBag size={24} className="hover:text-gray-400 cursor-pointer" /></NavLink>
						<NavLink href="/about"><FcAbout size={26} className="hover:text-gray-400 cursor-pointer"/></NavLink>
						<NavLink href="/login"><UserRound  size={26} className="hover:text-gray-400 cursor-pointer"/></NavLink>
						<NavLink href="/contacts"><CiLocationArrow1 size={26} className="hover:text-gray-400 cursor-pointer"/> </NavLink>
						<NavLink href="/brands">Brands</NavLink>
						<NavLink href="/categories">Categories</NavLink>
						<NavLink href="/products">Products</NavLink>
					
					</nav>
				</header>
			<section id="2">{children}</section>

				<footer id="4" className="foot-r">
					<div className="col">
						<h4>About</h4>
						<a href="#">About us</a>
						<a href="#">Privacy Policy</a>
						<a href="#">Terms & Conditions</a>
						<a href="#">Chat Us</a>
						<a href="#">Contact Us</a>
						
					</div>
					
					<div className="col services">
						<h4>Services</h4>
						<a href="#">24/7 Customer Support</a>
						<a href="#"> Free Shipping</a>
						<a href="#">Easy Returns</a>
						<a href="#">Orders</a>
					</div>

					<div className="col install">
						<h4>Pragna</h4>
						<a href="#">Pragna Books</a>
						<a href="#">IQ Note</a>
						<a href="#">Abhyasa</a>
					</div>
					<div className='f-logo'>
						<h4>IQ Note</h4>
					</div>

					<div className="copyright">
					<p>© 2025. IQ Note. All Rights Reserved.</p>
					</div>
				</footer>
			</body>
		</html>
	);
}

