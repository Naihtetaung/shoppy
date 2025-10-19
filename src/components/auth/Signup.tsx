'use client';

import client from '@/api/client';
import { Box, Button, Card, Flex, Text, TextField } from '@radix-ui/themes';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React from 'react';
import { toast } from 'sonner';

const Signup = () => {
  const router = useRouter()
  const handleSignup = async (e:any) => {
    e.preventDefault();
    const email = e.target[0]?.value;
    const password = e.target[1]?.value;

    const { data, error } = await client.auth.signUp({
      email,
      password,
    })
    if (data) {
      toast.success("Success, please login now.")
      setTimeout(() => {
        router.push('/login');
      }, 3000);
    }
    if (error) {
      toast.error("Unable to signup, Please try again.")
    }
  }

  return (
    <form
      onSubmit={handleSignup}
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
                required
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
                required
              />
            </div>

            {/* Login Button */}
            <Button variant="classic" color="orange" className='w-full mt-4'>
              Signup
            </Button>
            <Text size="3" className='block text-center'>Go Back to <Link href="/login" className='text-orange'>Login.</Link></Text>
          </Flex>
        </Card>
      </Box>
    </form>
  );
};

export default Signup;
