"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface ProductCardProps {
    id: string;
    name?: string;
    price?: string;
    stock?: number;
    images?: string[];
}

export default function MinimalProductCard({
    id,
    name = "DENIM OPERATOR JACKET",
    price = "₹2,999",
    stock = 9,
    images = [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    ],
}: ProductCardProps) {
    const [active, setActive] = useState(false);

    const cardRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const element = cardRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setActive(entry.isIntersecting);
            },
            {
                threshold: 0.6,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <Link
            href={`/product/${id}`}
            className="block"
        >
            <div
                ref={cardRef}
                className="
                    relative h-screen w-full
                    overflow-hidden bg-black text-white
                    cursor-pointer
                "
                onMouseEnter={() => setActive(true)}
                onMouseLeave={() => setActive(false)}
            >
                {/* BACKGROUND */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop"
                        alt=""
                        className="h-full w-full object-cover opacity-[0.14]"
                    />

                    <div className="absolute inset-0 bg-black/80" />
                </div>

                {/* MAIN */}
                <div className="relative z-10 h-full w-full border border-white/10">
                    {/* PRODUCT IMAGES */}
                    <div
                        className="
                            grid h-full
                            grid-cols-2 md:grid-cols-3
                        "
                    >
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className={`
                                    relative overflow-hidden
                                    border-r border-white/10

                                    ${
                                        index ===
                                        images.length - 1
                                            ? "border-r-0"
                                            : ""
                                    }

                                    ${
                                        index === 2
                                            ? "hidden md:block"
                                            : ""
                                    }
                                `}
                            >
                                <img
                                    src={image}
                                    alt={name}
                                    className="
                                        h-full w-full
                                        object-cover
                                        opacity-[0.94]
                                    "
                                />

                                <div className="absolute inset-0 bg-black/10" />
                            </div>
                        ))}
                    </div>

                    {/* FLOATING PRODUCT BAR */}
                    <div
                        className={`
                            absolute
                            bottom-4 md:bottom-6
                            left-1/2
                            z-30

                            w-[calc(100%-20px)]
                            md:w-[calc(100%-40px)]

                            -translate-x-1/2

                            transition-all
                            duration-500
                            ease-[cubic-bezier(0.22,1,0.36,1)]

                            ${
                                active
                                    ? "translate-y-0 opacity-100"
                                    : "translate-y-10 opacity-0 pointer-events-none"
                            }
                        `}
                    >
                        <div
                            className="
                                flex
                                min-h-[68px]
                                md:h-[78px]

                                items-center
                                justify-between

                                rounded-[22px]
                                md:rounded-[26px]

                                border border-white/10
                                bg-[#343232]

                                px-4 md:px-8
                                py-3 md:py-0

                                shadow-[0_10px_40px_rgba(0,0,0,0.45)]
                            "
                        >
                            {/* LEFT */}
                            <div className="min-w-0 flex-1">
                                <h2
                                    className="
                                        truncate

                                        text-[13px]
                                        sm:text-[15px]
                                        md:text-[26px]

                                        font-light
                                        uppercase

                                        tracking-[-0.08em]
                                        md:tracking-[-0.09em]

                                        leading-none
                                        text-white
                                    "
                                >
                                    {name}
                                </h2>
                            </div>

                            {/* RIGHT */}
                            <div
                                className="
                                    ml-4 md:ml-6

                                    flex items-center

                                    gap-4 md:gap-10

                                    shrink-0
                                "
                            >
                                {/* STOCK */}
                                <div className="hidden sm:flex flex-col items-end">
                                    <span
                                        className="
                                            text-[9px]
                                            md:text-[10px]

                                            font-medium
                                            uppercase

                                            tracking-[0.22em]
                                            md:tracking-[0.24em]

                                            text-white/35
                                        "
                                    >
                                        In Stock
                                    </span>

                                    <span
                                        className="
                                            mt-1

                                            text-[15px]
                                            md:text-[18px]

                                            font-light

                                            tracking-[-0.05em]
                                            md:tracking-[-0.06em]

                                            text-white
                                        "
                                    >
                                        {stock}
                                    </span>
                                </div>

                                {/* PRICE */}
                                <div
                                    className="
                                        flex items-center
                                        gap-2 md:gap-3
                                    "
                                >
                                    <div
                                        className="
                                            h-2.5 w-2.5
                                            md:h-3.5 md:w-3.5

                                            rounded-full
                                            bg-yellow-400
                                        "
                                    />

                                    <span
                                        className="
                                            text-[20px]
                                            sm:text-[24px]
                                            md:text-[40px]

                                            font-light

                                            tracking-[-0.08em]
                                            md:tracking-[-0.1em]

                                            leading-none
                                            text-white
                                        "
                                    >
                                        {price}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}