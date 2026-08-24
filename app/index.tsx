import { View, Text, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const properties = [
    { id: 1, title: "Modern Apartment", city: "Raipur", price: 4500000 },
    { id: 2, title: "Cozy Villa", city: "Bilaspur", price: 8500000 },
    { id: 3, title: "Luxury Penthouse", city: "Durg", price: 12000000 },
    { id: 4, title: "Suburban House", city: "Korba", price: 5500000 },
    { id: 5, title: "Compact Studio", city: "Raipur", price: 2500000 },
    { id: 6, title: "Family Duplex", city: "Bhilai", price: 6800000 },
    { id: 7, title: "Garden Cottage", city: "Raigarh", price: 3900000 },
    { id: 8, title: "City Center Flat", city: "Raipur", price: 5200000 },
    { id: 9, title: "Independent Floor", city: "Jagdalpur", price: 4100000 },
    {
      id: 10,
      title: "Traditional Bungalow",
      city: "Ambikapur",
      price: 7500000,
    },
  ];

  const renderItems = ({ item }) => (
    <View className="bg-zinc-800 mb-3 rounded-xl px-2 py-3 flex-col gap-3">
      <View className="flex-row justify-between ">
        <Text className="text-xl text-zinc-300">{item.title}</Text>
        <Text className="text-lg font-medium text-zinc-400">
          ₹{(item.price / 100000).toFixed(1)} Lakh
        </Text>
      </View>

      <Text className="text-gray-500">📍 {item.city}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-black px-3 py-2">
      {/* Header */}
      <View className=" bg-zinc-900 p-3 rounded-2xl ">
        <Text className="text-2xl font-bold text-white text-center py-4 ">
          Available Properties
        </Text>
      </View>

      <FlatList
        data={properties}
        renderItem={renderItems}
        keyExtractor={(items) => items.id.toString()}
        contentContainerClassName={"mt-3"}
      />
    </SafeAreaView>
  );
}
