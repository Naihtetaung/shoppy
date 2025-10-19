"use client";

import { usePostStore } from "@/app/store/usePostStore";
import { Box, Button, Card, Flex, Text } from "@radix-ui/themes";
import React, { useEffect, useState } from "react";
import Pagination from "../Paginate";
const ITEMS_PER_PAGE = 10;

const HomeComponents = () => {
  const { posts, fetchPosts, isLoading } = usePostStore();
  const [currentItems, setCurrentItems] = useState<typeof posts>([]);
  const [pageCount, setPageCount] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    const endOffset = itemOffset + ITEMS_PER_PAGE;
    setCurrentItems(posts.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(posts.length / ITEMS_PER_PAGE));
  }, [itemOffset, posts]);

  const handlePageClick = (event: { selected: number }) => {
    const newOffset = (event.selected * ITEMS_PER_PAGE) % posts.length;
    setItemOffset(newOffset);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg font-semibold text-orange-500">Loading...</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg font-semibold text-gray-500">No posts found</p>
      </div>
    );
  }

  return (
    <div className="container min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Box className="w-full flex flex-col gap-6">
        {currentItems.map((product, index) => (
          <Card key={index} size="3" className="shadow-md rounded-2xl mb-4">
            <Flex direction="row" justify="between" width="full">
              <Flex direction="column" gap="2">
                <Text size="3" className="font-bold text-2xl">
                  {product.name}
                </Text>
                <Text size="2" className="font-semibold text-xl">
                  {product.price}
                </Text>
              </Flex>
              <Flex direction="column" gap="2" align="end">
                <Text size="3" className="font-bold text-2xl">
                  {product.shop}
                </Text>
                <Button variant="soft" color="orange" size="2">
                  Buy
                </Button>
              </Flex>
            </Flex>
          </Card>
        ))}
      </Box>

      <div className="fixed bottom-0 left-0 right-0 z-10">
        <Pagination pageCount={pageCount} onPageChange={handlePageClick} />
      </div>
    </div>
  );
};

export default HomeComponents;
