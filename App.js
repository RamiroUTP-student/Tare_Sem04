import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert
} from "react-native";

import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validatePhone,
  passwordStrength
} from "./Validators";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    phone: ""
  });

  const [errors, setErrors] = useState({});

  // Para validar
  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });

    let error = "";

    switch (field) {
      case "name":
        error = validateName(value);
        break;
      case "email":
        error = validateEmail(value);
        break;
      case "password":
        error = validatePassword(value);
        break;
      case "confirm":
        error = validateConfirmPassword(form.password, value);
        break;
      case "phone":
        error = validatePhone(value);
        break;
    }

    setErrors({ ...errors, [field]: error });
  };

  const handleSubmit = () => {
    const newErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirm: validateConfirmPassword(form.password, form.confirm),
      phone: validatePhone(form.phone)
    };

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(e => e !== "");

    if (!hasError) {
      Alert.alert("Registro exitoso");
    }
  };

  const getIcon = (field) => {
    if (!form[field]) return "";
    return errors[field] ? "❌" : "✅";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro</Text>

      {/* Nombre */}
      <TextInput
        placeholder="Nombre"
        style={styles.input}
        onChangeText={(text) => handleChange("name", text)}
      />
      <Text>{getIcon("name")}</Text>
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      {/* Email */}
      <TextInput
        placeholder="Correo"
        style={styles.input}
        onChangeText={(text) => handleChange("email", text)}
      />
      <Text>{getIcon("email")}</Text>
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}

      {/* Password */}
      <TextInput
        placeholder="Contraseña"
        secureTextEntry
        style={styles.input}
        onChangeText={(text) => handleChange("password", text)}
      />
      <Text>{getIcon("password")}</Text>
      {errors.password && <Text style={styles.error}>{errors.password}</Text>}

      {/* Contraseña */}
      {form.password !== "" && (
        <Text>
          Fortaleza: {passwordStrength(form.password)}
        </Text>
      )}

      {/* Confirmar */}
      <TextInput
        placeholder="Confirmar contraseña"
        secureTextEntry
        style={styles.input}
        onChangeText={(text) => handleChange("confirm", text)}
      />
      <Text>{getIcon("confirm")}</Text>
      {errors.confirm && <Text style={styles.error}>{errors.confirm}</Text>}

      {/* Teléfono */}
      <TextInput
        placeholder="Teléfono"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={(text) => handleChange("phone", text)}
      />
      <Text>{getIcon("phone")}</Text>
      {errors.phone && <Text style={styles.error}>{errors.phone}</Text>}

      {/* Botón */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Registrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center"
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 10,
    borderRadius: 5
  },
  error: {
    color: "red",
    fontSize: 12
  },
  button: {
    backgroundColor: "blue",
    padding: 15,
    marginTop: 20,
    borderRadius: 5
  },
  buttonText: {
    color: "#fff",
    textAlign: "center"
  }
});