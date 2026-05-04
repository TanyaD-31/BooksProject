import { useCallback, useEffect, useRef, useState } from 'react';
import { SnackbarType } from '../enums';
import { AUTO_DISMISS_MS, MESSAGES } from '../constants/app';

interface SnackbarProps {
  message: string;
  visible: boolean;
  type: SnackbarType;
  onDismiss: () => void;
}

interface ShowOptions {
  message?: string;
  type?: SnackbarType;
}

interface UseSnackbarResult {
  show: (options?: ShowOptions) => void;
  snackbarProps: SnackbarProps;
}


export const useSnackbar = (): UseSnackbarResult => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [type, setType] = useState<SnackbarType>(SnackbarType.WARNING);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    setVisible(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const show = useCallback(
    ({
      message: msg = MESSAGES.SLOW_CONNECTION,
      type: snackbarType = SnackbarType.WARNING,
    }: ShowOptions = {}) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setMessage(msg);
      setType(snackbarType);
      setVisible(true);
      timerRef.current = setTimeout(() => setVisible(false), AUTO_DISMISS_MS);
    },
    [],
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return {
    show,
    snackbarProps: { message, visible, type, onDismiss: hide },
  };
};
