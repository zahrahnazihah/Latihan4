"use client";
import { Card } from "flowbite-react";

interface CardArticleProps {
  img: string;
  title: string;
  desc: string;
  author: string;
}

export default function CardArticle({ img, title, desc, author }: CardArticleProps) {
  return (
    <Card
      imgSrc={img}
      className="max-w-sm mx-auto hover:shadow-lg transition bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
    >
      <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
        {title}
      </h5>
      <p className="font-normal text-gray-700 dark:text-gray-400">{desc}</p>
      <p className="text-sm text-gray-500 italic">By {author}</p>
    </Card>
  );
}
