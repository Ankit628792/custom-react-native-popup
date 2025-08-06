import React, {createContext, useState, ReactNode} from 'react';
import {StyleProp, ViewStyle} from 'react-native';
import {
  HidePopupType,
  PopupConfig,
  PopupContextType,
  SetPopupDataType,
  ShowPopupProps,
} from './@types';

export const PopupContext = createContext<PopupContextType | undefined>(
  undefined,
);

export const PopupProvider = ({children}: {children: ReactNode}) => {
  const [popupConfigs, setPopupConfig] = useState<PopupConfig[]>([]);

  const showPopup = <T extends Record<string, unknown>>(
    data: ShowPopupProps<T> | React.ReactNode,
    customStyle?: StyleProp<ViewStyle>,
  ) => {
    if (
      React.isValidElement(data) ||
      typeof data === 'string' ||
      typeof data === 'number'
    ) {
      setPopupConfig((prevState) => [
        ...prevState,
        {
          isVisible: true,
          content: data,
          style: customStyle,
          override: false,
          onClickOutside: null,
          props: null,
        },
      ]);
      return;
    }

    if (typeof data === 'object' && data !== null && 'content' in data) {
      const {
        content,
        style = {},
        id = `${Date.now()}`,
        override = false,
        onClickOutside = null,
        props = null,
      } = data;

      const newPopup: PopupConfig<T> = {
        isVisible: true,
        content,
        style,
        override,
        onClickOutside,
        id,
        props,
      };

      setPopupConfig((prevState) => {
        const arr = [...prevState];
        if (override) {
          arr.pop();
          arr.push(newPopup);
        } else {
          arr.push(newPopup);
        }
        return arr;
      });
    }
  };

  const hidePopup = (prop: HidePopupType = 1) => {
    setPopupConfig((prev) => {
      const arr = [...prev];
      switch (typeof prop) {
        case 'function':
          prop();
          break;

        case 'string': {
          const index = arr.findIndex((item) => item.id === prop);
          if (index >= 0) arr.splice(index, 1);
          break;
        }

        case 'object': {
          if (Array.isArray(prop)) {
            prop.forEach((id) => {
              const index = arr.findIndex((item) => item.id === id);
              if (index >= 0) arr.splice(index, 1);
            });
            break;
          } else {
            if (arr.length) arr.pop();
            break;
          }
        }

        case 'number':
          arr.splice(-prop);
          break;

        default:
          if (arr.length) arr.pop();
          break;
      }
      return arr;
    });
  };

  const hideOverrides = () => {
    setPopupConfig((prevState) => [prevState[0]]);
  };

  const hideAllPopups = () => {
    setPopupConfig((prev) => {
      if (prev.length > 1) return [prev[prev.length - 1]];
      return [];
    });

    setPopupConfig([]);
  };

  const getPopupPropsById = <T extends Record<string, unknown>>(
    id: string,
  ): T | null => {
    const item = popupConfigs.find((popup) => popup.id === id);
    return (item?.props as T) || null;
  };

  const setPopupPropsById = <T extends Record<string, unknown>>({
    id,
    props,
    override = false,
  }: SetPopupDataType<T>) => {
    setPopupConfig((prevState) =>
      prevState.map((popup) =>
        popup.id === id
          ? {...popup, props: override ? {...popup.props, ...props} : props}
          : popup,
      ),
    );
  };

  return (
    <PopupContext.Provider
      value={{
        popupConfigs,
        showPopup,
        hidePopup,
        hideOverrides,
        hideAllPopups,
        getPopupPropsById,
        setPopupPropsById,
      }}>
      {children}
    </PopupContext.Provider>
  );
};
