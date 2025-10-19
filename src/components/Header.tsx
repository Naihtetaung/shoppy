"use client"

import { usePostStore } from "@/app/store/usePostStore";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { TabNav, TextField } from "@radix-ui/themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Header = () => {
  const pathname = usePathname();
  const { searchQuery, searchPosts, isLoading } = usePostStore();
  return (
    <div className="fixed top-0 right-0 left-0 z-10 bg-background">
      <div className="flex container flex-row gap-6 items-center justify-between px-20 h-16">
        <h1 className="text-xl text-orange font-bold">Shoppy</h1>
        <TabNav.Root>
          <TabNav.Link href="/home" active={pathname === "/home"}>
            Home
          </TabNav.Link>
          <TabNav.Link href="/library" active={pathname === "/library"}>
            Library
          </TabNav.Link>
        </TabNav.Root>
        <TextField.Root
          placeholder="Search the product…"
          className="w-full"
          value={searchQuery}
          onChange={(e) => searchPosts(e.target.value)}
        >
          <TextField.Slot>
            <MagnifyingGlassIcon height="16" width="16" />
          </TextField.Slot>
        </TextField.Root>
        <TabNav.Root>
          <TabNav.Link href="/upload" active={pathname === "/upload"}>
            Upload
          </TabNav.Link>
          <TabNav.Link href="/setting" active={pathname === "/setting"}>
            Setting
          </TabNav.Link>
        </TabNav.Root>
      </div>
    </div>
  );
};

export default Header;
