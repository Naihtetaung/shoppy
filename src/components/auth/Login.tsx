'use client';

import client from '@/api/client';
import { Box, Button, Card, Flex, Text, TextField } from '@radix-ui/themes';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Login = () => {
  const router = useRouter();
  const handleSignin = async (e:any) => {
      e.preventDefault();
      const email = e.target[0]?.value;
      const password = e.target[1]?.value;
  
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        toast.error("Unable to Signin, Please try again.")
      }
      if (data) {
        router.push("/home")
      }
    }
  return (
    <form
      onSubmit={handleSignin}
      className="flex items-center justify-center min-h-screen p-8"
    >
      <Box width="400px">
        <Card size="3" className="shadow-lg rounded-2xl">
          <Flex direction="column" gap="4">
            {/* Email Field */}
            <div className="w-full">
              <Text size="3" className="block text-left mb-2">
                Email
              </Text>
              <TextField.Root
                placeholder="Enter your email"
                className="w-full"
                type="email"
              />
            </div>

            {/* Password Field */}
            <div className="w-full">
              <Text size="3" className="block text-left mb-2">
                Password
              </Text>
              <TextField.Root
                placeholder="Enter your password"
                className="w-full"
                type="password"
              />
            </div>

            {/* Login Button */}
            <Button variant="classic" color="orange" className='w-full mt-4'>
                Login
            </Button>
            <Text size="3" className='block text-center'>If you don't have account. <Link href="/signup" className='text-orange'>Register</Link></Text>
          </Flex>
        </Card>
      </Box>
    </form>
  );
};

export default Login;
