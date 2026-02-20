import { create } from 'zustand'

interface ActiveStore {
    activeTab: string;
    setActiveTab: (active: string) => void;
}

const useActive = create<ActiveStore>((set) => ({
  activeTab: "Home",
  setActiveTab: (active: string) => set({ activeTab: active }),
}))

export default useActive
