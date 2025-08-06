import React from 'react';
import {View, Modal, Pressable, StyleProp, ViewStyle} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import Toast from 'react-native-toast-message';
import {usePopup} from '../../usePopup';
import {styles} from './styles';

interface PopupProps {
  toastConfig?: any;
  blurAmount?: number;
  animationType?: 'none' | 'slide' | 'fade';
  toastPosition?: 'top' | 'bottom';
  toastBottomOffset?: number;
  customStyles?: {
    blur?: StyleProp<ViewStyle>;
    overlay?: StyleProp<ViewStyle>;
    popup?: StyleProp<ViewStyle>;
  };
}

const Popup: React.FC<PopupProps> = ({
  toastConfig = {},
  blurAmount = 6,
  animationType = 'fade',
  toastPosition = 'top',
  toastBottomOffset = 20,
  customStyles = {}
}) => {
  const {popupConfigs, hidePopup} = usePopup();

  return (
    <>
      {popupConfigs.map((popup: any, index: number) => {
        const handlePress = () => {
          if (typeof popup.onClickOutside === 'function') {
            popup.onClickOutside();
          } else {
            hidePopup();
          }
        };

        const ModalComponent = Modal as any;
        const ViewComponent = View as any;
        const PressableComponent = Pressable as any;

        return (
          <ModalComponent
            key={`popup-${index}`}
            visible={popup.isVisible}
            transparent
            animationType={animationType}>
            <ViewComponent style={[styles.blur, customStyles.blur]}>
              <PressableComponent onPress={handlePress} style={[styles.blur, customStyles.blur]}>
                <BlurView blurAmount={blurAmount} style={[styles.blur, customStyles.blur]} />
              </PressableComponent>
              <ViewComponent style={[styles.overlay, customStyles.overlay]}>
                <ViewComponent style={[styles.popup, popup.style, customStyles.popup]}>{popup.content}</ViewComponent>
              </ViewComponent>
            </ViewComponent>
            <Toast 
              position={toastPosition} 
              bottomOffset={toastBottomOffset} 
              config={toastConfig} 
            />
          </ModalComponent>
        );
      })}
    </>
  );
};

export default Popup;
