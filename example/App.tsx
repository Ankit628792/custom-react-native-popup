import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { PopupProvider, usePopup, Popup } from '../src';

const ExampleComponent = () => {
  const { showPopup, hidePopup } = usePopup();

  const showSimplePopup = () => {
    showPopup(
      <View style={styles.popupContent}>
        <Text style={styles.title}>Simple Popup</Text>
        <Text style={styles.message}>This is a simple popup example.</Text>
        <Button title="Close" onPress={hidePopup} />
      </View>
    );
  };

  const showCustomPopup = () => {
    showPopup(
      {
        content: (
          <View style={styles.popupContent}>
            <Text style={styles.title}>Custom Styled Popup</Text>
            <Text style={styles.message}>
              This popup has custom styling and behavior.
            </Text>
            <Button title="Close" onPress={hidePopup} />
          </View>
        ),
        style: styles.customPopup,
        onClickOutside: hidePopup,
      }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Custom React Native Popup Example</Text>
      <Button title="Show Simple Popup" onPress={showSimplePopup} />
      <View style={styles.spacer} />
      <Button title="Show Custom Popup" onPress={showCustomPopup} />
      <Popup />
    </View>
  );
};

const App = () => {
  return (
    <PopupProvider>
      <ExampleComponent />
    </PopupProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  spacer: {
    height: 20,
  },
  popupContent: {
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },
  customPopup: {
    backgroundColor: '#e8f4fd',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#2196f3',
  },
});

export default App; 