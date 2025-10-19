"use client";

import { Box, Button, Flex, Text, TextField } from "@radix-ui/themes";
import React from "react";
import { toast } from "sonner";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePostStore } from "@/app/store/usePostStore";
import { Post } from "@/app/types/posts";
import { useForm } from "react-hook-form";

const formSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  price: z.string().min(1, { message: "Price is required" }),
  shop: z.string().min(1, { message: "Shop is required" }),
});

const UploadFormComponent = () => {
  const { addPost, isLoading } = usePostStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      price: "",
      shop: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      await addPost(data as Post);
      console.log("✅ Post created:", data);
      toast.success("Post created successfully");
      reset();
    } catch (error: any) {
      console.error("❌ Error creating post:", error);
      toast.error("Error creating post");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex items-center justify-center min-h-screen p-4"
    >
      <Box width="500px">
        <Flex direction="column" gap="4">
          {/* Name */}
          <div className="w-full">
            <Text size="3" className="block text-left mb-2">
              Name
            </Text>
            <TextField.Root
              placeholder="Enter product name"
              type="text"
              {...register("name")}
            />
            {errors.name && (
              <Text color="red" size="2">
                {errors.name.message}
              </Text>
            )}
          </div>

          {/* Price */}
          <div className="w-full">
            <Text size="3" className="block text-left mb-2">
              Price
            </Text>
            <TextField.Root
              placeholder="Enter price"
              type="text"
              {...register("price")}
            />
            {errors.price && (
              <Text color="red" size="2">
                {errors.price.message}
              </Text>
            )}
          </div>

          {/* Shop */}
          <div className="w-full">
            <Text size="3" className="block text-left mb-2">
              Shop
            </Text>
            <TextField.Root
              placeholder="Enter your shop"
              type="text"
              {...register("shop")}
            />
            {errors.shop && (
              <Text color="red" size="2">
                {errors.shop.message}
              </Text>
            )}
          </div>

          {/* Submit Button */}
          <div className="w-full flex justify-end mt-4">
            <Button variant="classic" color="orange" size="3" type="submit" disabled={isLoading}>
              { isLoading ? "Posting..." : "Post" }
            </Button>
          </div>
        </Flex>
      </Box>
    </form>
  );
};

export default UploadFormComponent;
