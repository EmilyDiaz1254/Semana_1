import * as React from "react";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  FlatList,
  TextInput,
  TouchableOpacity
} from "react-native";

const userProfile = {
  name: "Emily Diaz",
  title: "Frontend Developer",
  avatar: "https://i.pravatar.cc/300",
  bio: "Apasionada por crear interfaces limpias, atractivas y funcionales."
};

const cardData = [
  { id: "1", title: "React Native", description: "Aprender fundamentos y componentes esenciales." },
  { id: "2", title: "TypeScript", description: "Aplicar tipos, interfaces y seguridad en el código." },
  { id: "3", title:  "NativeWind", description: "Estilizar apps con TailwindCSS en React Native." }
];

const contactsData = [
  { id: "1", name: "Juan Pérez", phone: "3001234567" },
  { id: "2", name: "María Gómez", phone: "3019876543" },
  { id: "3", name: "Carlos Ruiz", phone: "3025647382" },
  { id: "4", name: "Ana Torres", phone: "3038765432" },
  { id: "5", name: "Luis Castro", phone: "3041237890" }
];

export default function App() {
  const [search, setSearch] = useState("");

  const filteredContacts = contactsData.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F9FAFB" }}>
      <ScrollView
        style={{ paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
      >

        {/* 🔹 Sección Perfil */}
        <View
          style={{
            alignItems: "center",
            marginTop: 30,
            marginBottom: 20,
            backgroundColor: "#ebc8fcff",
            padding: 20,
            borderRadius: 20
          }}
        >
          <Image
            source={{ uri: userProfile.avatar }}
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 3,
              borderColor: "#d4a0ecff"
            }}
          />
          <Text
            style={{
              fontSize: 26,
              fontWeight: "700",
              marginTop: 10,
              color: "#795299ff"
            }}
          >
            {userProfile.name}
          </Text>
          <Text style={{ fontSize: 16, color: "#9053c2ff", fontWeight: "500" }}>
            {userProfile.title}
          </Text>
          <Text
            style={{
              fontSize: 15,
              textAlign: "center",
              marginTop: 10,
              color: "#1E293B"
            }}
          >
            {userProfile.bio}
          </Text>
        </View>

        {/* 🔹 Tarjetas de habilidades */}
        <View style={{ marginBottom: 20 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#111827",
              marginBottom: 10
            }}
          >
            Mis Habilidades
          </Text>

          {cardData.map(card => (
            <View
              key={card.id}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 16,
                padding: 16,
                marginBottom: 12,
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 3 },
                elevation: 3
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "700", color: "#7e4ea5ff" }}>
                {card.title}
              </Text>
              <Text style={{ fontSize: 14, color: "#6B7280", marginTop: 4 }}>
                {card.description}
              </Text>
            </View>
          ))}
        </View>

        {/* 🔹 Lista de contactos */}
        <View style={{ marginBottom: 30 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "700",
              color: "#111827",
              marginBottom: 10
            }}
          >
            📇 Contactos
          </Text>

          <TextInput
            placeholder=" Buscar contacto..."
            placeholderTextColor="#9CA3AF"
            value={search}
            onChangeText={setSearch}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 12,
              padding: 12,
              borderWidth: 1,
              borderColor: "#D1D5DB",
              marginBottom: 15
            }}
          />

          <FlatList
            data={filteredContacts}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{
                  backgroundColor: "#FFFFFF",
                  padding: 16,
                  borderRadius: 12,
                  marginBottom: 10,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderWidth: 1,
                  borderColor: "#E5E7EB",
                  elevation: 2
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "600", color: "#111827" }}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 14, color: "#6B7280" }}>
                  {item.phone}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
