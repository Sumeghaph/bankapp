import { useUser } from '@clerk/clerk-expo'
import { Redirect, Stack } from 'expo-router'

export default function AppLayout() {
  const { isSignedIn, isLoaded } = useUser()

  if (!isLoaded) return null

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />
  }

  return <Stack screenOptions={{ headerShown: false }} />
}
