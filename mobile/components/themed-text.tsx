import React from "react";
import { Text, StyleSheet, TextProps } from "react-native";

type ThemedTextProps = TextProps & {
  type?: "default" | "title" | "link";
};

export function ThemedText({ style, type = "default", ...props }: ThemedTextProps) {
  return (
    <Text
      style={[
        styles.default,
        type === "title" && styles.title,
        type === "link" && styles.link,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    color: "#111",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  link: {
    fontSize: 16,
    color: "#2f95dc",
  },
});
