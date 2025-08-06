import {useContext} from 'react';
import {PopupContextType} from '../provider/@types';
import {PopupContext} from '../provider';

export const usePopup = (): PopupContextType => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error('usePopup must be used within a PopupProvider');
  }
  return context;
};
