import { AuthContext } from '@/components/context/AuthProvider'
import React, { useContext } from 'react'

const useAuth = () => {
    const context = useContext(AuthContext);
    if(!AuthContext) {
        throw new Error("useAuth must be inside AuthProvider")
    }
  return context
}

export default useAuth