import { ClerkProvider } from '@clerk/clerk-expo'
import { Slot } from 'expo-router'
import * as SecureStore from 'expo-secure-store'
import SafeScreen from '@/components/SafeScreen'
import { StatusBar } from 'expo-status-bar';
const tokenCache = {
  async getToken(key) {
    return await SecureStore.getItemAsync(key)
  },
  async saveToken(key, value) {
    return await SecureStore.setItemAsync(key, value)
  },
}

export default function Layout() {
  return (
    <SafeScreen screenOptions={{ headerShown: false }}>
    <ClerkProvider tokenCache={tokenCache} >
      <Slot />
      <StatusBar style='dark'/>
    </ClerkProvider>
    </SafeScreen>
  )
}
