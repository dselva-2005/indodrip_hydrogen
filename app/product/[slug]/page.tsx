"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FramerStyleGlassNavbar from "@/components/sidebar";

const images = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
];

const accordionItems = [
    {
        title: "Description",
        content:
            "Heavyweight operator denim jacket featuring a washed finish and structured silhouette.",
    },
    {
        title: "Materials",
        content:
            "100% cotton denim. Reinforced seams and premium YKK hardware.",
    },
    {
        title: "Shipping",
        content:
            "Worldwide shipping available. Dispatch within 2–4 business days.",
    },
];

export default function ProductDetailPage() {
    const [activeImage, setActiveImage] = useState(0);
    const [openAccordion, setOpenAccordion] = useState(0);

    const [zoomed, setZoomed] = useState(false);

    const [position, setPosition] = useState({
        x: 50,
        y: 50,
    });

    const handleMouseMove = (
        e: React.MouseEvent<HTMLDivElement>
    ) => {
        const rect =
            e.currentTarget.getBoundingClientRect();

        const x =
            ((e.clientX - rect.left) /
                rect.width) *
            100;

        const y =
            ((e.clientY - rect.top) /
                rect.height) *
            100;

        setPosition({ x, y });
    };

    return (
        <div className="w-full bg-black text-white">
            <FramerStyleGlassNavbar/>
            <div
                className="
                    grid
                    min-h-screen
                    w-full

                    md:grid-cols-[1fr_140px_1fr]
                "
            >
                {/* MOBILE IMAGE */}
                <div className="relative h-[50vh] md:hidden">
                    <img
                        src={images[activeImage]}
                        alt=""
                        className="
                            h-full
                            w-full
                            object-cover
                        "
                    />
                </div>

                {/* DESKTOP IMAGE */}
                <div
                    className="
                        relative
                        hidden
                        h-screen
                        overflow-hidden
                        md:block
                    "
                    onMouseEnter={() =>
                        setZoomed(true)
                    }
                    onMouseLeave={() =>
                        setZoomed(false)
                    }
                    onMouseMove={handleMouseMove}
                >
                    <img
                        src={images[activeImage]}
                        alt=""
                        draggable={false}
                        className="
                            absolute
                            inset-0

                            h-full
                            w-full

                            select-none
                            object-cover

                            transition-transform
                            duration-150
                            ease-out
                        "
                        style={{
                            transform: zoomed
                                ? "scale(2.2)"
                                : "scale(1)",
                            transformOrigin: `${position.x}% ${position.y}%`,
                        }}
                    />
                </div>

                {/* THUMBNAILS */}
                <div
                    className="
                        grid
                        grid-cols-4

                        border-y
                        border-white/10

                        md:grid-cols-1
                        md:grid-rows-4

                        md:border-y-0
                        md:border-l
                        md:border-r
                        md:border-white/10
                    "
                >
                    {images.map(
                        (image, index) => (
                            <button
                                key={index}
                                onClick={() =>
                                    setActiveImage(
                                        index
                                    )
                                }
                                className={`
                                    relative
                                    overflow-hidden

                                    md:border-b
                                    md:border-white/10
                                    md:last:border-b-0

                                    transition-all
                                    duration-300

                                    ${
                                        activeImage ===
                                        index
                                            ? "opacity-100"
                                            : "opacity-40"
                                    }
                                `}
                            >
                                <img
                                    src={image}
                                    alt=""
                                    className="
                                        h-full
                                        w-full
                                        object-cover
                                    "
                                />
                            </button>
                        )
                    )}
                </div>

                {/* RIGHT PANEL */}
                <div
                    className="
                        grid
                        grid-rows-[auto_72px_1fr]
                    "
                >
                    {/* HEADER */}
                    <div
                        className="
                            flex
                            flex-col
                            justify-between

                            border-b
                            border-white/10

                            p-6
                            md:p-10
                        "
                    >
                        <div>
                            <h1
                                className="
                                    text-3xl
                                    md:text-6xl

                                    font-light
                                    uppercase

                                    tracking-[-0.08em]
                                "
                            >
                                Denim Operator Jacket
                            </h1>

                            <p
                                className="
                                    mt-4
                                    max-w-xl

                                    text-sm
                                    md:text-base

                                    leading-relaxed

                                    text-white/65
                                "
                            >
                                Heavyweight washed denim
                                jacket designed with a
                                structured silhouette and
                                modern operator-inspired
                                detailing.
                            </p>
                        </div>

                        <div
                            className="
                                mt-8

                                flex
                                items-end
                                justify-between
                            "
                        >
                            <div>
                                <div
                                    className="
                                        text-[11px]

                                        uppercase

                                        tracking-[0.25em]

                                        text-white/40
                                    "
                                >
                                    In Stock
                                </div>

                                <div
                                    className="
                                        mt-1

                                        text-2xl

                                        tracking-[-0.05em]
                                    "
                                >
                                    9
                                </div>
                            </div>

                            <div
                                className="
                                    text-4xl
                                    md:text-6xl

                                    font-light

                                    tracking-[-0.08em]
                                "
                            >
                                ₹2,999
                            </div>
                        </div>
                    </div>

                    {/* BUY BUTTON */}
                    <button
                        className="
                            border-b
                            border-white/10

                            text-lg
                            md:text-xl

                            uppercase

                            tracking-[-0.04em]

                            transition-all
                            duration-300

                            hover:bg-white
                            hover:text-black
                        "
                    >
                        Buy Now
                    </button>

                    {/* ACCORDION */}
                    <div>
                        {accordionItems.map(
                            (item, index) => (
                                <div
                                    key={
                                        item.title
                                    }
                                    className="
                                        border-b
                                        border-white/10
                                    "
                                >
                                    <button
                                        onClick={() =>
                                            setOpenAccordion(
                                                openAccordion ===
                                                    index
                                                    ? -1
                                                    : index
                                            )
                                        }
                                        className="
                                            flex
                                            h-16
                                            w-full

                                            items-center
                                            justify-between

                                            px-6
                                            md:px-8
                                        "
                                    >
                                        <span
                                            className="
                                                uppercase
                                                tracking-[-0.04em]
                                            "
                                        >
                                            {
                                                item.title
                                            }
                                        </span>

                                        <ChevronDown
                                            size={
                                                18
                                            }
                                            className={`
                                                transition-transform
                                                duration-300
                                                ${
                                                    openAccordion ===
                                                    index
                                                        ? "rotate-180"
                                                        : ""
                                                }
                                            `}
                                        />
                                    </button>

                                    <div
                                        className={`
                                            overflow-hidden

                                            transition-all
                                            duration-300

                                            ${
                                                openAccordion ===
                                                index
                                                    ? "max-h-48"
                                                    : "max-h-0"
                                            }
                                        `}
                                    >
                                        <div
                                            className="
                                                px-6
                                                pb-6

                                                text-sm
                                                leading-relaxed

                                                text-white/70
                                            "
                                        >
                                            {
                                                item.content
                                            }
                                        </div>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}