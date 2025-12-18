import React, {
  createContext,
  type ReactNode,
  useCallback,
  useMemo,
  useState,
} from "react";
import { v4 as uuidv4 } from "uuid";
import {
  getEnterAnimationClass,
  getExitAnimationClass,
} from "../../utils/constant/constants";

export interface NotificationObject {
  id: string;
  success: boolean;
  message: string;
  showNotification: boolean;
  notificationDirection:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "center";
}
export interface NotificationContextApiProps {
  notificationInfoArray: Array<NotificationObject>;

  handelNotification: (
    data: NotificationFunctionParamsInterface,
    direction:
      | "top-right"
      | "top-left"
      | "bottom-right"
      | "bottom-left"
      | "center",
    timeOut?: number,
  ) => void;
}
export interface NotificationFunctionParamsInterface {
  success: boolean;
  message: string;
}

const NotificationContext = createContext<
  NotificationContextApiProps | undefined
>(undefined);

const NotificationContextApiProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [notificationInfoArray, setNotificationInfoArray] = useState<
    Array<NotificationObject>
  >([]);
  /* This function is used to add the notification in the ui this function takes two parameter one is an object which have two keys one is success and the second one is the message also the second parameter of the function is used to indicate the position of the notification we have the notification position like ("top-right","top-left","bottom-right","bottom-left","center") */
  const handelNotification = useCallback(
    (
      data: NotificationFunctionParamsInterface,
      direction?:
        | "top-right"
        | "top-left"
        | "bottom-right"
        | "bottom-left"
        | "center",
      timeOut?: number,
    ) => {
      if (!data?.message) return;

      // we will generate an unique id using the uuidv4 such that we can easily remove the notification from the dom

      const notificationId = uuidv4();

      /* this function will add the notification array and this notification array is used by the notification component and that component will render the notification  */
      setNotificationInfoArray((previous) => [
        ...previous,
        {
          id: notificationId,
          success: data.success,
          message: data.message,
          notificationDirection: direction || "top-right",
          showNotification: true,
        },
      ]);

      /* This is an SetTime Out Function that will remove the notification this will run after a specified time through (timeout) or it have the default time of 3000 this will firstly get the element and after that it will remove the enter animation and add the exit animation */

      setTimeout(() => {
        const element = document.getElementById(notificationId);
        if (element) {
          element.classList.remove(
            getEnterAnimationClass[direction || "top-right"],
          );
          element.classList.add(
            getExitAnimationClass[direction || "top-right"],
          );
          const onAnimationEnd = () => {
            setNotificationInfoArray((previous) =>
              previous.filter((item) => item.id !== notificationId),
            );
            element.removeEventListener("animationend", onAnimationEnd);
          };

          element.addEventListener("animationend", onAnimationEnd);
        }
      }, timeOut || 3000);
    },
    [],
  );

  const NotificationContextValue = useMemo(() => {
    return {
      notificationInfoArray,
      handelNotification,
    };
  }, [notificationInfoArray, handelNotification]);
  return (
    <NotificationContext.Provider value={NotificationContextValue}>
      {children}
    </NotificationContext.Provider>
  );
};

export { NotificationContext, NotificationContextApiProvider };
