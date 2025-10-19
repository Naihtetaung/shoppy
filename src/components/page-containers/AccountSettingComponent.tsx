"use client";
import useAuth from "@/hooks/useAuth";
import { ChevronRightIcon, EnterIcon, ExitIcon } from "@radix-ui/react-icons";
import { Box, Card, Flex, Text } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import React from "react";

const AccountSettingComponent = () => {
  const { user, loading, logout } = useAuth() ?? {
    user: null,
    loading: true,
    logout: async () => {},
  };
  const router = useRouter();

  const handleAuthClick = async () => {
    try {
      await logout();
      console.log("User logged out");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Box width="400px">
        <Card size="4">
          <div className="text-center mb-4">
            <Text size="4" className="font-semibold">
              {user?.email ?? ""}
            </Text>
          </div>
          <Flex direction="column" gap="2">
            <Flex justify="between" align="center">
              <Text size="3" className="font-semibold">
                Change Password
              </Text>
              <ChevronRightIcon />
            </Flex>
            <Flex
              justify="between"
              align="center"
              className="cursor-pointer"
              onClick={handleAuthClick}
            >
              <Text size="3" className="font-semibold">
                {user ? "Log Out" : "Login"}
              </Text>
              {user ? <ExitIcon className="rotate-180" /> : <EnterIcon />}
            </Flex>
          </Flex>
        </Card>
      </Box>
    </div>
  );
};

export default AccountSettingComponent;
