"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const SIDEBAR_STORAGE_KEY = "a23-sidebar-collapsed";

type SidebarContextValue = {
  collapsed: boolean;
  mobileOpen: boolean;
  setCollapsed: (value: boolean) => void;
  toggleCollapsed: () => void;
  setMobileOpen: (value: boolean) => void;
  toggleMobileOpen: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

let mobileOpenState = false;
const mobileListeners = new Set<() => void>();

function subscribeMobile(listener: () => void) {
  mobileListeners.add(listener);
  return () => {
    mobileListeners.delete(listener);
  };
}

function getMobileOpen() {
  return mobileOpenState;
}

function setMobileOpenState(value: boolean) {
  mobileOpenState = value;
  mobileListeners.forEach((listener) => listener());
}

function subscribeCollapsed(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("a23-sidebar-change", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("a23-sidebar-change", listener);
  };
}

function getCollapsedSnapshot() {
  return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === "true";
}

function getCollapsedServerSnapshot() {
  return false;
}

function writeCollapsed(value: boolean) {
  window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(value));
  window.dispatchEvent(new Event("a23-sidebar-change"));
}

export function SidebarProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const collapsed = useSyncExternalStore(
    subscribeCollapsed,
    getCollapsedSnapshot,
    getCollapsedServerSnapshot,
  );

  const mobileOpen = useSyncExternalStore(
    subscribeMobile,
    getMobileOpen,
    () => false,
  );

  const setCollapsed = useCallback((value: boolean) => {
    writeCollapsed(value);
  }, []);

  const toggleCollapsed = useCallback(() => {
    writeCollapsed(!getCollapsedSnapshot());
  }, []);

  const setMobileOpen = useCallback((value: boolean) => {
    setMobileOpenState(value);
  }, []);

  const toggleMobileOpen = useCallback(() => {
    setMobileOpenState(!mobileOpenState);
  }, []);

  const value = useMemo(
    () => ({
      collapsed,
      mobileOpen,
      setCollapsed,
      toggleCollapsed,
      setMobileOpen,
      toggleMobileOpen,
    }),
    [
      collapsed,
      mobileOpen,
      setCollapsed,
      toggleCollapsed,
      setMobileOpen,
      toggleMobileOpen,
    ],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider");
  }
  return context;
}
