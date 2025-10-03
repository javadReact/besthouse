"use client"

import NavLinks from "@/app/ui/dashboard/NavLinks";

const dashboardLinks = [
    {
        name: "داشبورد",
        url: "/dashboard",
    },
    {
        name: "مشتریان",
        url: "/dashboard/customers",
    },
    {
        name: "فاکتور ها",
        url: "/dashboard/invoices",
    }
]

export default function Layout({children}: { children: React.ReactNode }) {

    return (
        <div style={{width: '100%', display: 'flex'}}>
            <div style={{width: '20%'}}>
                <NavLinks
                    link={dashboardLinks}
                />
            </div>
            <div style={{width: '80%'}}>
                {children}
            </div>
        </div>
    );
}