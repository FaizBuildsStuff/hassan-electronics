import BestSellingStore from "@/components/BestSellingStore";
import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import TodaysForYou from "@/components/TodaysForYou";
import Trending from "@/components/trending";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <Hero />
    <Categories />
    <Trending />
    <TodaysForYou />
    <BestSellingStore />
    </>
  );
}
