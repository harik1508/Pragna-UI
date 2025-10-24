'use client';

import React from 'react';
import Link from 'next/link';
import { useSelectedLayoutSegments } from 'next/navigation';
import './global.css'

export default function NavLink({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) {
	const segment = useSelectedLayoutSegments();

	const active = `/${segment[0] || ''}` === href;

	return (
		<Link className={active ? 'navbar_li' : 'navbar_li'} href={href}>
			{children}
		</Link>
	);
}