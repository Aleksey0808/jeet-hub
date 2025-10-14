
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontContext';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);
  const fonts = useFont();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
        colors={['#15181D', '#1F212E', '#33384E']}
        style={styles.backgroundImg}
      >
      <View style={styles.progressContainer}>
        <Text style={[styles.title, {fontFamily: fonts.regular}]}>Enjoy the Journey!</Text>
        <Progress.Bar
          progress={progress} 
          width={140} 
          height={10}
          color="#28e147ff" 
          unfilledColor="#000" 
          borderWidth={1} 
          borderColor='#fff'
          borderRadius={10} 
          animated={true} 
        />
      </View>
      </LinearGradient>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  title: {
    marginBottom: 400,
    color: '#4AB416',
    fontSize: 32,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 80, 
    marginRight: 20,
  },
});

export default PreviewScreen;
