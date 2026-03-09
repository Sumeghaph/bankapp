
import { useSignIn } from '@clerk/clerk-expo'
import { EmailCodeFactor } from '@clerk/types'
import { Link, useRouter } from 'expo-router'
import { KeyboardAwareScrollView, KeyboardAwareSrollView } from 'react-native-keyboard-aware-scroll-view'
import { useCallback, useState } from 'react'
import * as React from 'react'
import { Pressable, StyleSheet, TextInput, View, Image, Text, TouchableOpacity } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import {styles} from "@/assets/styles/auth.styles.js";
import { ThemedText } from "../../components/themed-text";
import { ThemedView } from "../../components/themed-view";



const [error, setError] = useState("")
export default function Page() {
    const { signIn, setActive, isLoaded } = useSignIn()
    const router = useRouter()

    const [emailAddress, setEmailAddress] = useState('')
    const [password, setPassword] = useState('')
    const [code, setCode] = useState('')
    const [showEmailCode, setShowEmailCode] = useState(false)

    // Handle the submission of the sign-in form
    const onSignInPress = useCallback(async () => {
        if (!isLoaded) return

        // Start the sign-in process using the email and password provided
        try {
            const signInAttempt = await signIn.create({
                identifier: emailAddress,
                password,
            })

            // If sign-in process is complete, set the created session as active
            // and redirect the user
            if (signInAttempt.status === 'complete') {
                await setActive({
                    session: signInAttempt.createdSessionId,
                    navigate: async ({ session }) => {
                        if (session?.currentTask) {
                            // Check for tasks and navigate to custom UI to help users resolve them
                            // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
                            console.log(session?.currentTask)
                            return
                        }

                        router.replace('/')
                    },
                })
            } else if (signInAttempt.status === 'needs_second_factor') {
                // Check if email_code is a valid second factor
                // This is required when Client Trust is enabled and the user
                // is signing in from a new device.
                // See https://clerk.com/docs/guides/secure/client-trust
                const emailCodeFactor = signInAttempt.supportedSecondFactors?.find(
                    (factor) => factor.strategy === 'email_code'
                )

                if (emailCodeFactor) {
                    await signIn.prepareSecondFactor({
                        strategy: 'email_code',
                        emailAddressId: emailCodeFactor.emailAddressId,
                    })
                    setShowEmailCode(true)
                }
            } else {
                // If the status is not complete, check why. User may need to
                // complete further steps.
                console.error(JSON.stringify(signInAttempt, null, 2))
            }
        } catch (err) {
            // See https://clerk.com/docs/guides/development/custom-flows/error-handling
            // for more info on error handling
            console.error(JSON.stringify(err, null, 2))
        }
    }, [isLoaded, signIn, setActive, router, emailAddress, password])

    // Handle the submission of the email verification code
    const onVerifyPress = React.useCallback(async () => {
        if (!isLoaded) return

        try {
            const signInAttempt = await signIn.attemptSecondFactor({
                strategy: 'email_code',
                code,
            })

            if (signInAttempt.status === 'complete') {
                await setActive({
                    session: signInAttempt.createdSessionId,
                    navigate: async ({ session }) => {
                        if (session?.currentTask) {
                            // Check for tasks and navigate to custom UI to help users resolve them
                            // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
                            console.log(session?.currentTask)
                            return
                        }

                        router.replace('/')
                    },
                })
            } else {
                console.error(JSON.stringify(signInAttempt, null, 2))
            }
        } catch (err) {
            console.error(JSON.stringify(err, null, 2))
        }
    }, [isLoaded, signIn, setActive, router, code])

    // Display email code verification form
    if (showEmailCode) {
        return (
            <ThemedView style={styles.container}>
                <ThemedText type="title" style={styles.title}>
                    Verify your email
                </ThemedText>
                <ThemedText style={styles.description}>
                    A verification code has been sent to your email.
                </ThemedText>
                <TextInput
                    style={styles.input}
                    value={code}
                    placeholder="Enter verification code"
                    placeholderTextColor="#666666"
                    onChangeText={(code) => setCode(code)}
                    keyboardType="numeric"
                />
                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={onVerifyPress}
                >
                    <ThemedText style={styles.buttonText}>Verify</ThemedText>
                </Pressable>
            </ThemedView>
        )
    }

    return (
        <KeyboardAwareScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} enableOnAndroid={true} enableAutomaticScroll={true} extraScrollHeight={30} >

            <View>
                <Image
                    source={require("../../assets/revenue-i2.png")}
                    style={styles.
                        illustration}
                />
                <Text style={styles.title}>Welcome Back</Text>
                {error ? (
                    <View style={styles.errorBox}>
                        <Ionicons name="alert-circle" size={16} color={COLORS.expenses} />
                        <Text style={styles.errorText}>{error}</Text>
                        <TouchableOpacity onPress={() => setError(null)}>
                            <Ionicons name="close" size={16} color={COLORS.textLight} />
                        </TouchableOpacity>
                    </View>
                ) : null}

                <ThemedText style={styles.label}>Email address</ThemedText>
                <TextInput
                    style={[styles.input, error && styles.errorInput]}
                    autoCapitalize="none"
                    value={emailAddress}
                    placeholder="Enter email"
                    placeholderTextColor="#9A8478"
                    onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
                    keyboardType="email-address"
                />
                <ThemedText style={styles.label}>Password</ThemedText>
                <TextInput
                    style={[styles.input, error && styles.errorInput]}
                    value={password}
                    placeholder="Enter password"
                    placeholderTextColor="#9A8478"
                    secureTextEntry={true}
                    onChangeText={(password) => setPassword(password)}
                />
                <Pressable
                    style={({ pressed }) => [
                        styles.button,
                        (!emailAddress || !password) && styles.buttonDisabled,
                        pressed && styles.buttonPressed,
                    ]}
                    onPress={onSignInPress}
                    disabled={!emailAddress || !password}
                >
                    <ThemedText style={styles.buttonText}>Sign in</ThemedText>
                </Pressable>
                <View style={styles.linkContainer}>
                    <ThemedText style={styles.footerText}>Don't have an account? </ThemedText>
                    <Link href="/sign-up">
                        <ThemedText type="link"style={styles.linkText}>Sign up</ThemedText>
                    </Link>
                </View>
            </View>
        </KeyboardAwareScrollView>
    )
}

