import React from 'react';
import Link from "next/link";

export default function NavLinks({ link }: { link: string[] }) {
    return (
        <>
            {link.map((link: string) => {
                return (
                    <div
                        className="flex"
                        key={link?.url}
                    >
                        <Link
                            href={link?.url}
                            className="link"
                        >
                            {link?.name}
                        </Link>
                    </div>
                );
            })}git init
        </>
    );
};

