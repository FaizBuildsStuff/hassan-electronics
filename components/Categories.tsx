"use client";

import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
  Camera,
  Gamepad2,
  Tv,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    title: "Smartphones",
    count: "120+",
    icon: Smartphone,
  },
  {
    title: "Laptops",
    count: "80+",
    icon: Laptop,
  },
  {
    title: "Audio",
    count: "65+",
    icon: Headphones,
  },
  {
    title: "Watches",
    count: "50+",
    icon: Watch,
  },
  {
    title: "Cameras",
    count: "30+",
    icon: Camera,
  },
  {
    title: "Gaming",
    count: "40+",
    icon: Gamepad2,
  },
  {
    title: "TV & Displays",
    count: "25+",
    icon: Tv,
  },
  {
    title: "Accessories",
    count: "150+",
    icon: Cpu,
  },
];

export default function Categories() {
  return (
    <section className="relative py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Grid */}
        <div className="flex flex-wrap items-center justify-between gap-6 lg:gap-4">
  {categories.map((item, index) => {
    const Icon = item.icon;

    return (
      <button
        key={index}
        className="
          group
          flex
          flex-col
          items-center
          gap-3
          min-w-[90px]
          transition-all
          duration-300
        "
      >
        {/* Icon Circle */}
        <div
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            bg-zinc-100
            border
            border-zinc-200
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:border-zinc-300
            group-hover:shadow-lg
          "
        >
          <Icon
            size={30}
            className="
              text-zinc-800
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />
        </div>

        <div className="text-center">
          <h3 className="text-sm font-semibold text-zinc-900">
            {item.title}
          </h3>

          <p className="text-xs text-zinc-500">
            {item.count}
          </p>
        </div>
      </button>
    );
  })}

  {/* All Categories */}
  <button
    className="
      group
      flex
      flex-col
      items-center
      gap-3
      min-w-[90px]
    "
  >
    <div
      className="
        flex
        h-20
        w-20
        items-center
        justify-center
        rounded-full
        border
        border-zinc-300
        bg-white
        transition-all
        duration-500
        group-hover:scale-110
        group-hover:bg-zinc-900
      "
    >
      <ArrowUpRight
        size={28}
        className="
          text-zinc-800
          transition-colors
          duration-500
          group-hover:text-white
        "
      />
    </div>

    <span className="text-sm font-semibold text-zinc-900">
      All Categories
    </span>
  </button>
</div>
      </div>
    </section>
  );
}