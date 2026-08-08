import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ITEM_WIDTH = SCREEN_WIDTH * 0.45; // ~2 items visible at once
const AUTO_SCROLL_INTERVAL = 3000; // ms

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 10,
  },
  card: {
    width: ITEM_WIDTH,
    borderColor: "#466E2C",
    borderWidth: 2,
    borderRadius: 5,
    marginHorizontal: 5,
    padding: 6,
    alignItems: "center",
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 4,
  },
  label: {
    marginTop: 6,
    fontWeight: "600",
    textAlign: "center",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 8,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#ccc",
  },
  dotActive: {
    backgroundColor: "#466E2C",
    width: 18,
  },
});

interface Category {
  categoryID: string;
  categoryName: string;
  imageURL: string;
  description: string;
}

export default function SlideShow ({categories,onCategoryPress}: {
  categories: Category[];
  onCategoryPress: (name: string) => void;
}){
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

useEffect(() => {
  if (categories.length === 0) return;
  const interval = setInterval(() => {
    setCurrentIndex((prev) => {
      const next = (prev + 1) % categories.length; // wrap to 0 at end
      flatListRef.current?.scrollToIndex({ index: next, animated: true });
      return next;
    });
  }, AUTO_SCROLL_INTERVAL);

  return () => clearInterval(interval);
}, [categories.length]);

  const renderItem = ({ item }: { item: Category }) => (
    <Pressable
      onPress={() => onCategoryPress(item.categoryID)}
      style={styles.card}
    >
      <Image
        source={{ uri: `${ImageBaseURL}${item.imageURL}` }}
        style={styles.img}
      />
      <Text style={styles.label}>{item.categoryName}</Text>
    </Pressable>
  );

  return (
    <View>
      <FlatList
        ref={flatListRef}
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.categoryID}-${index}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH + 10} // card width + margin
        decelerationRate="fast"
        getItemLayout={(_, index) => ({
          length: ITEM_WIDTH + 10,
          offset: (ITEM_WIDTH + 10) * index,
          index,
        })}
        contentContainerStyle={styles.listContent}
      />

      {/* Dot indicators */}
<View style={styles.dots}>
  {categories.map((_, i) => (
    <View
      key={i}
      style={[
        styles.dot,
        currentIndex === i && styles.dotActive,
      ]}
    />
  ))}
</View>
    </View>
  );
};
