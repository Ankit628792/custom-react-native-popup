// Export the main components
export {default as Popup} from './component/popup';
export {PopupProvider} from './provider';
export {usePopup} from './usePopup';

// Export types
export type {
  PopupConfig,
  ShowPopupProps,
  HidePopupType,
  SetPopupDataType,
  PopupContextType,
} from './provider/@types'; 