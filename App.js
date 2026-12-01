
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

export default function App() {
  const [target, setTarget] = useState('');
  const [ports, setPorts] = useState('1-1000');
  const [authorized, setAuthorized] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101C35" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>NETSCAN<Text style={styles.blue}> PRO</Text></Text>
          <Text style={styles.subtitle}>NETWORK SECURITY SCANNER</Text>
        </View>

        <View style={styles.status}>
          <View style={styles.dot} />
          <Text style={styles.statusText}>Scanner Ready</Text>
        </View>

        <Text style={styles.heading}>New Scan</Text>
        <Text style={styles.description}>
          Scan a system you own or have permission to test.
        </Text>

        <Text style={styles.label}>TARGET IP / HOSTNAME</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 192.168.1.1"
          placeholderTextColor="#77849B"
          value={target}
          onChangeText={setTarget}
          autoCapitalize="none"
        />
        <TouchableOpacity
  style={styles.permission}
  onPress={() => setAuthorized(!authorized)}
  activeOpacity={0.8}
>
  <View style={[
    styles.checkbox,
    authorized && styles.checkedBox
  ]}>
    {authorized && (
      <Text style={styles.checkmark}>✓</Text>
    )}
  </View>

  <Text style={styles.permissionText}>
    I have permission to scan this target.
  </Text>
</TouchableOpacity>

        <Text style={styles.label}>PORT CONFIGURATION</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 80,443 or 1-1000"
          placeholderTextColor="#77849B"
          value={ports}
          onChangeText={setPorts}
        />

        <View style={styles.info}>
          <Text style={styles.infoTitle}>SCAN INFORMATION</Text>
          <Text style={styles.infoText}>Protocol: TCP</Text>
          <Text style={styles.infoText}>Maximum ports: 2,000</Text>
          <Text style={styles.infoText}>Scan type: Port discovery</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
         if (!target.trim()) {
          Alert.alert('Target required', 'Enter an IP address or hostname.');
          return;
          }

         if (!authorized) {
          Alert.alert(
            'Permission required',
            'Please confirm that you have permission to scan this target.'
           );
            return;
          }

          Alert.alert(
            'Ready to scan',
            'Your permission has been confirmed. We will connect the scanner next.'
           );
        }}
        >
          <Text style={styles.buttonText}>START SCAN</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>NETSCAN PRO © 2026</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101C35',
  },
  content: {
    padding: 22,
    paddingTop: 55,
  },
  header: {
    marginBottom: 28,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 1,
  },
  blue: {
    color: '#38BDF8',
  },
  subtitle: {
    color: '#8293AE',
    fontSize: 10,
    letterSpacing: 3,
    marginTop: 5,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#19334A',
    padding: 13,
    borderRadius: 10,
    marginBottom: 30,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    marginRight: 10,
  },
  statusText: {
    color: '#86EFAC',
    fontWeight: '600',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  description: {
    color: '#A7B3C8',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 28,
  },
  label: {
    color: '#8FA4C2',
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 17,
    letterSpacing: 1,
  },
  input: {
    backgroundColor: '#1B2A45',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#344563',
    borderRadius: 10,
    padding: 16,
    fontSize: 15,
  },
  info: {
    backgroundColor: '#1B2A45',
    padding: 17,
    borderRadius: 10,
    marginTop: 27,
  },
  infoTitle: {
    color: '#38BDF8',
    fontWeight: 'bold',
    marginBottom: 12,
    fontSize: 12,
  },
  infoText: {
    color: '#C3CEE0',
    fontSize: 13,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#0EA5E9',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 1,
  },
  footer: {
    color: '#687994',
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 20,
    fontSize: 10,
  },
  permission: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 22,
},

checkbox: {
  width: 22,
  height: 22,
  borderWidth: 1.5,
  borderColor: '#64748B',
  borderRadius: 5,
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 12,
},

checkedBox: {
  backgroundColor: '#0EA5E9',
  borderColor: '#0EA5E9',
},

checkmark: {
  color: '#FFFFFF',
  fontWeight: 'bold',
},

permissionText: {
  color: '#C3CEE0',
  fontSize: 13,
  flex: 1,
},
});
