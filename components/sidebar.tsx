"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Menu,
    Search,
    ShoppingBag,
    ChevronRight,
    ChevronLeft,
    X,
} from "lucide-react";

const policies = [
    "Privacy Policy",
    "Return & Exchange",
    "Shipping & Delivery",
    "Terms & Conditions",
];

export default function MinimalDrawerNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [mobilePolicies, setMobilePolicies] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    return (
        <>
            {/* FIXED FLOATING NAV */}
            <div className="pointer-events-none fixed left-0 top-0 z-[999] flex h-screen">
                {/* SIDEBAR */}
                <motion.div
                    animate={{
                        backgroundColor: menuOpen
                            ? "rgba(255,255,255,0.035)"
                            : "rgba(255,255,255,0)",
                        backdropFilter: menuOpen
                            ? "blur(24px)"
                            : "blur(0px)",
                    }}
                    transition={{ duration: 0.3 }}
                    className="
                        pointer-events-auto
                        relative
                        flex h-screen
                        w-2/3 md:w-[20vw]
                        max-w-[360px]
                        min-w-[220px]
                        shrink-0
                        flex-col
                        border-r border-white/10
                    "
                >
                    {/* GLASS */}
                    <motion.div
                        animate={{
                            opacity: menuOpen ? 1 : 0,
                        }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-0 bg-white/[0.02]"
                    />

                    {/* CONTENT */}
                    <div className="relative z-10 flex h-full flex-col px-7 md:px-8">
                        {/* TOP */}
                        <div className="pt-8 md:pt-10">
                            <div className="space-y-1">
                                <button
                                    onClick={() => setSearchOpen(true)}
                                    className="
        block
        text-left
        text-[20px] md:text-[22px]
        font-light
        uppercase
        tracking-[-0.07em]
        text-white/92
    "
                                >
                                    Search
                                </button>

                                <button
                                    onClick={() => setCartOpen(true)}
                                    className="
        block
        text-left
        text-[20px] md:text-[22px]
        font-light
        uppercase
        tracking-[-0.07em]
        text-white/92
    "
                                >
                                    Bag (1)
                                </button>
                            </div>
                        </div>

                        {/* CENTER */}
                        <div className="flex flex-1 items-center">
                            <AnimatePresence mode="wait">
                                {menuOpen && (
                                    <motion.div
                                        key={
                                            mobilePolicies
                                                ? "policies"
                                                : "more"
                                        }
                                        initial={{
                                            opacity: 0,
                                            x: -12,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        exit={{
                                            opacity: 0,
                                            x: -12,
                                        }}
                                        transition={{
                                            duration: 0.2,
                                        }}
                                        className="w-full"
                                    >
                                        {/* MOBILE */}
                                        <div className="block md:hidden">
                                            {!mobilePolicies ? (
                                                <button
                                                    onClick={() =>
                                                        setMobilePolicies(
                                                            true
                                                        )
                                                    }
                                                    className="
                                                        flex flex-col
                                                        items-start
                                                        text-left
                                                    "
                                                >
                                                    <span
                                                        className="
                                                            text-[28px]
                                                            font-light
                                                            uppercase
                                                            tracking-[-0.09em]
                                                            leading-none
                                                            text-white
                                                        "
                                                    >
                                                        More
                                                    </span>

                                                    <div
                                                        className="
                                                            mt-3
                                                            flex items-center gap-2
                                                            text-[9px]
                                                            uppercase
                                                            tracking-[0.28em]
                                                            text-white/40
                                                        "
                                                    >
                                                        open

                                                        <ChevronRight
                                                            size={12}
                                                        />
                                                    </div>
                                                </button>
                                            ) : (
                                                <div className="space-y-8">
                                                    {/* BACK */}
                                                    <button
                                                        onClick={() =>
                                                            setMobilePolicies(
                                                                false
                                                            )
                                                        }
                                                        className="
                                                            flex items-center gap-2
                                                            text-[9px]
                                                            uppercase
                                                            tracking-[0.28em]
                                                            text-white/40
                                                        "
                                                    >
                                                        <ChevronLeft
                                                            size={12}
                                                        />
                                                        back
                                                    </button>

                                                    {/* LINKS */}
                                                    <div className="space-y-4">
                                                        {policies.map(
                                                            (item) => (
                                                                <a
                                                                    key={
                                                                        item
                                                                    }
                                                                    href="#"
                                                                    className="
                                                                        block
                                                                        text-[18px]
                                                                        font-light
                                                                        uppercase
                                                                        tracking-[-0.05em]
                                                                        text-white/92
                                                                    "
                                                                >
                                                                    {item}
                                                                </a>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* DESKTOP */}
                                        <div className="hidden md:block">
                                            <button
                                                onClick={() =>
                                                    setDrawerOpen(true)
                                                }
                                                className="
                                                    flex flex-col
                                                    items-start
                                                    text-left
                                                "
                                            >
                                                <span
                                                    className="
                                                        text-[42px]
                                                        font-light
                                                        uppercase
                                                        tracking-[-0.1em]
                                                        leading-none
                                                        text-white
                                                    "
                                                >
                                                    More
                                                </span>

                                                <div
                                                    className="
                                                        mt-4
                                                        flex items-center gap-2
                                                        text-[9px]
                                                        uppercase
                                                        tracking-[0.28em]
                                                        text-white/40
                                                    "
                                                >
                                                    open

                                                    <ChevronRight
                                                        size={12}
                                                    />
                                                </div>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* BOTTOM */}
                        <div className="pb-8 md:pb-10">
                            <button
                                onClick={() => {
                                    setMenuOpen((prev) => !prev);

                                    if (menuOpen) {
                                        setDrawerOpen(false);
                                        setMobilePolicies(false);
                                    }
                                }}
                                className="text-white"
                            >
                                <motion.div
                                    animate={{
                                        rotate: menuOpen ? 90 : 0,
                                    }}
                                    transition={{
                                        duration: 0.25,
                                    }}
                                >
                                    {menuOpen ? (
                                        <X
                                            size={30}
                                            strokeWidth={2.2}
                                        />
                                    ) : (
                                        <Menu
                                            size={30}
                                            strokeWidth={2.2}
                                        />
                                    )}
                                </motion.div>
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* DESKTOP EXTENDED DRAWER */}
                <AnimatePresence>
                    {drawerOpen && (
                        <motion.div
                            initial={{
                                width: 0,
                                opacity: 0,
                            }}
                            animate={{
                                width: 340,
                                opacity: 1,
                            }}
                            exit={{
                                width: 0,
                                opacity: 0,
                            }}
                            transition={{
                                width: {
                                    duration: 0.35,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                                opacity: {
                                    duration: 0.2,
                                },
                            }}
                            className="
                                pointer-events-auto
                                relative
                                hidden h-screen overflow-hidden
                                border-r border-white/10
                                backdrop-blur-2xl
                                md:block
                            "
                        >
                            {/* GLASS */}
                            <div className="absolute inset-0 bg-white/[0.03]" />

                            {/* CONTENT */}
                            <div
                                className="
                                    relative z-10
                                    flex h-full items-center
                                    px-12
                                "
                            >
                                <div className="space-y-6">
                                    {policies.map((item, index) => (
                                        <motion.a
                                            key={item}
                                            href="#"
                                            initial={{
                                                opacity: 0,
                                                x: -20,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                delay:
                                                    index * 0.06,
                                                duration: 0.25,
                                            }}
                                            className="
                                                block
                                                text-[24px]
                                                font-light
                                                uppercase
                                                tracking-[-0.06em]
                                                text-white/92
                                            "
                                        >
                                            {item}
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <AnimatePresence>
                {searchOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="
                fixed inset-0 z-[1200]
                pointer-events-auto
            "
                    >
                        {/* DARK BACKDROP */}
                        <div
                            className="
                    absolute inset-0
                    bg-black/70
                    backdrop-blur-sm
                "
                            onClick={() => setSearchOpen(false)}
                        />

                        {/* SEARCH CONTAINER */}
                        <div
                            className="
                    absolute
                    left-1/2
                    top-[25vh]
                    w-full
                    -translate-x-1/2
                    -translate-y-1/2
                    px-6
                    md:px-12
                "
                        >
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 30,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: 20,
                                }}
                                transition={{
                                    duration: 0.35,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="
                        mx-auto
                        w-full
                        max-w-4xl
                    "
                            >
                                <div
                                    className="
                            flex items-center
                            border-b
                            border-white/20
                            pb-4
                        "
                                >
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder="Search products..."
                                        className="
                                w-full
                                bg-transparent

                                text-3xl
                                md:text-6xl

                                font-light
                                tracking-[-0.08em]

                                text-white

                                outline-none

                                placeholder:text-white/25
                            "
                                    />

                                    <button
                                        onClick={() =>
                                            setSearchOpen(false)
                                        }
                                        className="
                                ml-6
                                shrink-0
                                text-white/60
                                transition
                                hover:text-white
                            "
                                    >
                                        <X size={28} />
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <AnimatePresence>
                {cartOpen && (
                    <>
                        {/* BACKDROP */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setCartOpen(false)}
                            className="
                    fixed inset-0
                    z-[1100]
                    bg-black/50
                    backdrop-blur-sm
                "
                        />

                        {/* CART DRAWER */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                duration: 0.45,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                    fixed
                    right-0
                    top-0
                    z-[1101]

                    flex
                    h-screen
                    w-full
                    max-w-[540px]
                    flex-col

                    border-l
                    border-black/10

                    bg-[#f3f3f3]
                    text-black
                "
                        >
                            {/* HEADER */}
                            <div
                                className="
                        flex items-center justify-end

                        border-b border-black/15

                        px-8
                        py-8
                    "
                            >
                                <h2
                                    className="
                            text-2xl md:text-4xl
                            font-semibold
                            uppercase
                        "
                                >
                                    BAG (1)
                                </h2>
                            </div>

                            {/* ITEMS */}
                            <div className="flex-1 overflow-y-auto p-8">
                                <div className="border border-black/20">
                                    <div className="flex">
                                        {/* IMAGE */}
                                        <div
                                            className="
                                    h-[190px]
                                    w-[180px]
                                    shrink-0
                                    border-r border-black/20
                                "
                                        >
                                            <img
                                                src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
                                                alt=""
                                                className="h-full w-full object-cover"
                                            />
                                        </div>

                                        {/* INFO */}
                                        <div className="flex-1 p-4">
                                            <h3 className="text-2xl font-semibold">
                                                Cache Bootcut Jeans
                                            </h3>

                                            <p className="mt-1 text-2xl text-black/50">
                                                INR 3,549
                                            </p>

                                            <div className="mt-2 text-2xl">
                                                30
                                            </div>

                                            <div className="mt-6 flex items-center gap-4">
                                                <div
                                                    className="
                                            flex
                                            h-12
                                            w-[130px]
                                            items-center
                                            justify-between

                                            border border-black/40
                                            px-4
                                        "
                                                >
                                                    <button>-</button>

                                                    <span>1</span>

                                                    <button>+</button>
                                                </div>

                                                <button>
                                                    <X size={22} />
                                                </button>
                                            </div>

                                            <div
                                                className="
                                        mt-6
                                        text-3xl
                                        font-bold
                                    "
                                            >
                                                INR 2,799
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* SUBTOTAL */}
                            <div
                                className="
                        border-t border-black/10

                        px-8
                        py-8
                    "
                            >
                                <div className="flex justify-between">
                                    <span
                                        className="
                                text-xl
                                uppercase
                            "
                                    >
                                        Subtotal
                                    </span>

                                    <span
                                        className="
                                text-2xl
                                font-bold
                            "
                                    >
                                        INR 2,799
                                    </span>
                                </div>
                            </div>

                            {/* CHECKOUT */}
                            <button
                                className="
                        h-[100px]

                        bg-black
                        text-white

                        text-2xl
                        font-semibold
                        uppercase

                        transition-opacity
                        hover:opacity-90
                    "
                            >
                                Checkout
                            </button>

                            {/* CLOSE */}
                            <button
                                onClick={() => setCartOpen(false)}
                                className="
                        flex
                        h-[110px]
                        items-center

                        px-8

                        text-black
                    "
                            >
                                <X size={52} strokeWidth={3} />
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}