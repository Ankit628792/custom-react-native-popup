import {StyleProp, ViewStyle} from 'react-native';

export interface PopupConfig<T = Record<string, unknown>> {
  id?: string;
  isVisible: boolean;
  content: React.ReactNode | null;
  style?: StyleProp<ViewStyle>;
  override?: boolean;
  onClickOutside?: (() => void) | null;
  props?: T | null;
}

export interface ShowPopupProps<T = Record<string, unknown>>
  extends PopupConfig<T> {
  isVisible?: boolean;
}
export type HidePopupType =
  | (() => void)
  | string
  | string[]
  | number
  | null
  | undefined;

export type SetPopupDataType<T> = {
  id: string;
  props: T;
  override?: boolean;
};

export interface PopupContextType<T = Record<string, unknown>> {
  popupConfigs: PopupConfig<T>[];
  showPopup: <T extends Record<string, unknown>>(
    options: ShowPopupProps<T> | React.ReactNode,
    style?: StyleProp<ViewStyle>,
  ) => void;
  hidePopup: (handler?: HidePopupType) => void;
  hideOverrides: () => void;
  hideAllPopups: () => void;
  getPopupPropsById: <T extends Record<string, unknown>>(
    id: string,
  ) => T | null;
  setPopupPropsById: <T extends Record<string, unknown>>(
    data: SetPopupDataType<T>,
  ) => void;
}
