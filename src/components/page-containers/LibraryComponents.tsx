"use client";

import React, { useEffect } from "react";
import {
  Dialog,
  Box,
  Button,
  Card,
  Flex,
  Text,
  TextField,
} from "@radix-ui/themes";
import { usePostStore } from "@/app/store/usePostStore";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ✅ Schema for validation
const editPostSchema = z.object({
  name: z.string().min(1, "Name is required"),
  price: z.string().min(1, "Price is required"),
});

type EditPostForm = z.infer<typeof editPostSchema>;

const LibraryComponents = () => {
  const { posts, fetchPosts, editPost, removePost, isLoading } = usePostStore();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this post?")) {
      removePost(id);
    }
  };

  const onSubmit =
    (productId: number): SubmitHandler<EditPostForm> =>
    async (data) => {
      try {
        await editPost(productId, data.name, data.price);
      } catch (error) {
        console.error("Edit failed:", error);
      }
    };

  return (
    <div className="container min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Box className="w-full flex flex-col gap-6">
        {posts.map((product) => (
          <Card
            key={product.id}
            size="3"
            className="shadow-md rounded-2xl mb-4"
          >
            <Flex direction="row" justify="between" width="full">
              <Flex direction="column" gap="2">
                <Text size="3" className="font-bold text-2xl">
                  {product.name}
                </Text>
                <Text size="2" className="font-semibold text-xl">
                  {product.shop}
                </Text>
              </Flex>
              <Flex direction="column" gap="2" align="end">
                <Text size="3" className="font-bold text-2xl">
                  {product.price}
                </Text>
                <Flex gap="2">
                  <Dialog.Root>
                    <Dialog.Trigger>
                      <Button variant="soft" color="red" size="2">
                        Delete
                      </Button>
                    </Dialog.Trigger>
                    <Dialog.Content maxWidth="450px">
                      <Dialog.Title>Confirm delete?</Dialog.Title>
                      <Dialog.Description size="2">
                        Are you want to sure to delete this product?
                      </Dialog.Description>

                      <Flex gap="3" mt="4" justify="end">
                        <Dialog.Close>
                          <Button variant="soft" color="gray">
                            Cancel
                          </Button>
                        </Dialog.Close>
                        <Dialog.Close>
                          <Button
                            variant="solid"
                            color="red"
                            onClick={() => handleDelete(product.id)}
                            disabled={isLoading}
                          >
                            Delete
                          </Button>
                        </Dialog.Close>
                      </Flex>
                    </Dialog.Content>
                  </Dialog.Root>

                  {/* ✅ Edit Dialog */}
                  <Dialog.Root>
                    <Dialog.Trigger>
                      <Button variant="outline" color="orange" size="2">
                        Edit
                      </Button>
                    </Dialog.Trigger>

                    <Dialog.Content maxWidth="450px">
                      <Dialog.Title>Edit Product</Dialog.Title>
                      <Dialog.Description size="2" mb="4">
                        Make changes to your product.
                      </Dialog.Description>

                      {/* ✅ Hook Form Inside Dialog */}
                      <EditForm
                        key={product.id}
                        defaultValues={{
                          name: product.name,
                          price: product.price,
                        }}
                        onSubmit={onSubmit(product.id)}
                        isLoading={isLoading}
                      />
                    </Dialog.Content>
                  </Dialog.Root>
                </Flex>
              </Flex>
            </Flex>
          </Card>
        ))}
      </Box>
    </div>
  );
};

// ✅ Extracted Form Component
const EditForm: React.FC<{
  defaultValues: EditPostForm;
  onSubmit: SubmitHandler<EditPostForm>;
  isLoading: boolean;
}> = ({ defaultValues, onSubmit, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EditPostForm>({
    resolver: zodResolver(editPostSchema),
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Flex direction="column" gap="3">
        <label>
          <Text as="div" size="2" mb="1" weight="bold">
            Name
          </Text>
          <TextField.Root {...register("name")} />
          {errors.name && (
            <Text size="1" color="red">
              {errors.name.message}
            </Text>
          )}
        </label>

        <label>
          <Text as="div" size="2" mb="1" weight="bold">
            Price
          </Text>
          <TextField.Root {...register("price")} />
          {errors.price && (
            <Text size="1" color="red">
              {errors.price.message}
            </Text>
          )}
        </label>
      </Flex>

      <Flex gap="3" mt="4" justify="end">
        <Dialog.Close>
          <Button variant="soft" color="gray">
            Cancel
          </Button>
        </Dialog.Close>
        <Dialog.Close>
          <Button type="submit" disabled={isSubmitting || isLoading}>
            Save
          </Button>
        </Dialog.Close>
      </Flex>
    </form>
  );
};

export default LibraryComponents;
