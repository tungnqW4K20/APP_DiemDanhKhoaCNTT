// import { Ionicons } from '@expo/vector-icons';
// import { useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import {
//     Image,
//     KeyboardAvoidingView,
//     Platform,
//     SafeAreaView,
//     StatusBar,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from 'react-native';

// const COLORS = {
//   primary: '#3B5998',
//   background: '#F0F2F5',
//   white: '#FFFFFF',
//   text: '#333333',
//   lightGray: '#A0A0A0',
//   cardShadow: '#000',
//   danger: '#D9534F',
// };

// const LOGO_URL = 'https://e7.pngegg.com/pngimages/584/337/png-clipart-ho-chi-minh-city-university-of-technology-and-education-hung-yen-university-of-technology-and-education-ho-chi-minh-city-pedagogical-university-college-estudents-triangle-logo-thumbnail.png';

// export default function LoginScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isPasswordVisible, setIsPasswordVisible] = useState(false);
//   const router = useRouter();
//   const handlePress = () => {
//     router.push('/'); 
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.container}>
//         <View style={styles.innerContainer}>
//           <Image source={{ uri: LOGO_URL }} style={styles.logo} />

//           <Text style={styles.title}>Đăng nhập</Text>
//           <Text style={styles.subtitle}>Chào mừng trở lại, vui lòng nhập thông tin của bạn.</Text>

//           {/* Input Email */}
//           <View style={styles.inputContainer}>
//             <Ionicons name="person-outline" size={22} color={COLORS.lightGray} style={styles.inputIcon} />
//             <TextInput
//               style={styles.input}
//               placeholder="Email hoặc Tên đăng nhập"
//               placeholderTextColor={COLORS.lightGray}
//               keyboardType="email-address"
//               value={email}
//               onChangeText={setEmail}
//               autoCapitalize="none"
//             />
//           </View>

//           {/* Input Password */}
//           <View style={styles.inputContainer}>
//             <Ionicons name="lock-closed-outline" size={22} color={COLORS.lightGray} style={styles.inputIcon} />
//             <TextInput
//               style={styles.input}
//               placeholder="Mật khẩu"
//               placeholderTextColor={COLORS.lightGray}
//               secureTextEntry={!isPasswordVisible}
//               value={password}
//               onChangeText={setPassword}
//             />
//             <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
//               <Ionicons name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'} size={24} color={COLORS.lightGray} />
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.forgotPasswordButton}>
//             <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
//           </TouchableOpacity>
          
//           {/* Nút Đăng nhập */}
//           <TouchableOpacity style={styles.loginButton} onPress={handlePress}>
//             <Text style={styles.loginButtonText}>Đăng nhập</Text>
//             </TouchableOpacity>

//            {/* Nút Đăng xuất - Được thiết kế để sử dụng ở màn hình khác */}
//           <TouchableOpacity style={styles.logoutButton}>
//             <Text style={styles.logoutButtonText}>Đăng xuất</Text>
//           </TouchableOpacity>
          

//         </View>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   innerContainer: {
//     paddingHorizontal: 25,
//     alignItems: 'center',
//   },
//   logo: {
//     width: 90,
//     height: 90,
//     resizeMode: 'contain',
//     marginBottom: 40,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: COLORS.text,
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: COLORS.lightGray,
//     marginBottom: 30,
//     textAlign: 'center',
//   },
//   inputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.white,
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     paddingVertical: Platform.OS === 'ios' ? 15 : 5,
//     width: '100%',
//     marginBottom: 15,
//     elevation: 2,
//     shadowColor: COLORS.cardShadow,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.05,
//     shadowRadius: 2,
//   },
//   inputIcon: {
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     color: COLORS.text,
//   },
//   forgotPasswordButton: {
//     alignSelf: 'flex-end',
//     marginBottom: 20,
//   },
//   forgotPasswordText: {
//     fontSize: 14,
//     color: COLORS.primary,
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 10,
//     paddingVertical: 15,
//     width: '100%',
//     alignItems: 'center',
//     elevation: 3,
//     shadowColor: COLORS.primary,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 5,
//     marginBottom: 20,
//   },
//   loginButtonText: {
//     color: COLORS.white,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   logoutButton: {
//     borderColor: COLORS.danger,
//     borderWidth: 1,
//     borderRadius: 10,
//     paddingVertical: 15,
//     width: '100%',
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   logoutButtonText: {
//     color: COLORS.danger,
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   logoutNote: {
//       fontSize: 12,
//       color: COLORS.lightGray,
//       marginTop: 8,
//       fontStyle: 'italic',
//   }
// });

import { useAuth } from '@/components/ui/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const COLORS = {
  primary: '#3B5998',
  background: '#F0F2F5',
  white: '#FFFFFF',
  text: '#333333',
  lightGray: '#A0A0A0',
  cardShadow: '#000',
  danger: '#D9534F',
};

const LOGO_URL = 'https://e7.pngegg.com/pngimages/584/337/png-clipart-ho-chi-minh-city-university-of-technology-and-education-hung-yen-university-of-technology-and-education-ho-chi-minh-city-pedagogical-university-college-estudents-triangle-logo-thumbnail.png';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
const { login } = useAuth();

  const router = useRouter();

  // const handleLogin = async () => {
  //   try {
  //     const response = await fetch("http://192.168.0.116:3000/api/auth/login", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json"
  //       },
  //       body: JSON.stringify({ username, password })
  //     });

  //     const res = await response.json();
  //     console.log("RES:", res);

  //     if (!res.success) {
  //       alert(res.message);
  //       return;
  //     }

  //     await AsyncStorage.setItem("token", res.data.token);
  //     await AsyncStorage.setItem("user", JSON.stringify(res.data.user));

  //     router.push("/"); // Điều hướng sau login

  //   } catch (err) {
  //     console.log("Login Error:", err);
  //     alert("Không thể kết nối máy chủ!");
  //   }
  // };

  const handleLogin = async () => {
  try {
    await login(username, password);
    router.push("/"); // điều hướng sau login
  } catch (err: any) {
    alert(err.message);
  }
};
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.innerContainer}>
          
          {/* LOGO */}
          <Image source={{ uri: LOGO_URL }} style={styles.logo} />

          <Text style={styles.title}>Đăng nhập</Text>
          <Text style={styles.subtitle}>Chào mừng trở lại, vui lòng nhập thông tin của bạn.</Text>

          {/* USERNAME */}
          <View style={styles.inputContainer}>
            <Ionicons name="person-outline" size={22} color={COLORS.lightGray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Tên đăng nhập"
              placeholderTextColor={COLORS.lightGray}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          {/* PASSWORD */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={22} color={COLORS.lightGray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Mật khẩu"
              placeholderTextColor={COLORS.lightGray}
              secureTextEntry={!isPasswordVisible}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
              <Ionicons
                name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                size={24}
                color={COLORS.lightGray}
              />
            </TouchableOpacity>
          </View>

          {/* Quên mật khẩu */}
          <TouchableOpacity style={styles.forgotPasswordButton}>
            <Text style={styles.forgotPasswordText}>Quên mật khẩu?</Text>
          </TouchableOpacity>

          {/* Nút đăng nhập */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Đăng nhập</Text>
          </TouchableOpacity>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  innerContainer: {
    paddingHorizontal: 25,
    alignItems: 'center',
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.lightGray,
    marginBottom: 30,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === 'ios' ? 15 : 5,
    width: '100%',
    marginBottom: 15,
    elevation: 2,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 15,
    width: '100%',
    alignItems: 'center',
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    marginBottom: 20,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  }
});
