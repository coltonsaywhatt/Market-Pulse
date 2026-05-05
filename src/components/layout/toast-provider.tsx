"use client";

import * as Toast from "@radix-ui/react-toast";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface ToastItem {
  id: string;
  title: string;
  description?: string;
}

const ToastContext = createContext<(item: Omit<ToastItem, "id">) => void>(() => undefined);

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const notify = useCallback((item: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random()}`;
    setItems((current) => [...current, { ...item, id }]);
  }, []);
  const value = useMemo(() => notify, [notify]);

  return (
    <Toast.Provider swipeDirection="right">
      <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
      {items.map((item) => (
        <Toast.Root
          key={item.id}
          className="glass fixed bottom-24 right-4 z-50 w-[min(360px,calc(100vw-2rem))] rounded-lg p-4 text-sm data-[state=closed]:animate-out data-[state=open]:animate-in dark:text-white"
          duration={2600}
          onOpenChange={(open) => {
            if (!open) setItems((current) => current.filter((toast) => toast.id !== item.id));
          }}
        >
          <Toast.Title className="font-semibold">{item.title}</Toast.Title>
          {item.description ? <Toast.Description className="mt-1 text-slate-500 dark:text-slate-400">{item.description}</Toast.Description> : null}
        </Toast.Root>
      ))}
      <Toast.Viewport />
    </Toast.Provider>
  );
}
