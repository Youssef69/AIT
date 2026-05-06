import { createContext, useContext, useState, type ReactNode } from "react";

export type LiveMode = "SOLO" | "OCTOGONE";

interface LiveImagesState {
  mode: LiveMode;
  setMode: (m: LiveMode) => void;
  // SOLO
  soloImage: string | null;
  setSoloImage: (img: string | null) => void;
  // OCTOGONE
  imgA:  string | null; setImgA:  (img: string | null) => void;
  imgA1: string | null; setImgA1: (img: string | null) => void;
  imgB:  string | null; setImgB:  (img: string | null) => void;
  imgB1: string | null; setImgB1: (img: string | null) => void;
  // Helpers
  clearAll: () => void;
  clearOctogone: () => void;
}

const LiveImagesContext = createContext<LiveImagesState | null>(null);

export function LiveImagesProvider({ children }: { children: ReactNode }) {
  const [mode, setMode]         = useState<LiveMode>("SOLO");
  const [soloImage, setSoloImage] = useState<string | null>(null);
  const [imgA,  setImgA]  = useState<string | null>(null);
  const [imgA1, setImgA1] = useState<string | null>(null);
  const [imgB,  setImgB]  = useState<string | null>(null);
  const [imgB1, setImgB1] = useState<string | null>(null);

  const clearAll = () => {
    setSoloImage(null);
    setImgA(null); setImgA1(null);
    setImgB(null); setImgB1(null);
  };

  const clearOctogone = () => {
    setImgA(null); setImgA1(null);
    setImgB(null); setImgB1(null);
  };

  return (
    <LiveImagesContext.Provider value={{
      mode, setMode,
      soloImage, setSoloImage,
      imgA, setImgA,
      imgA1, setImgA1,
      imgB, setImgB,
      imgB1, setImgB1,
      clearAll,
      clearOctogone,
    }}>
      {children}
    </LiveImagesContext.Provider>
  );
}

export function useLiveImages(): LiveImagesState {
  const ctx = useContext(LiveImagesContext);
  if (!ctx) throw new Error("useLiveImages must be used inside LiveImagesProvider");
  return ctx;
}
