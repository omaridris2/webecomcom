import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import Link from "next/link";
import Logo from "./Logo";

const MyCarousel1 = () => {
  return (
    <div className="flex justify-center mt-8">
      <Carousel className="w-full max-w-7xl relative">
        <CarouselContent>
          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/1">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/2">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/3">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/4">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/5">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/6">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>

          <CarouselItem className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/3">
            <Link href="/customize/7">
              <nav className="flex items-center p-4 cursor-pointer">
                <Logo />
              </nav>
            </Link>
          </CarouselItem>
        </CarouselContent>

        <CarouselPrevious className="-left-4 text-black" />
        <CarouselNext className="-right-4 text-black" />
      </Carousel>
    </div>
  );
};

export default MyCarousel1;
