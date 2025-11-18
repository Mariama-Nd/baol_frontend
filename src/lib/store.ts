import { create } from "zustand";

type UIState = { busy: boolean; setBusy: (b:boolean)=>void; };
export const useUI = create<UIState>((set)=>({
  busy:false,
  setBusy:(b)=>set({busy:b})
}));
