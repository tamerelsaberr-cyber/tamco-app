"use client";

import { create } from "zustand";
import {
  WoodType,
  RouterBitType,
  CncDesignItem,
  INITIAL_CNC_DESIGNS,
} from "../lib/cnc/cnc-types";
import { calculateCncQuote, CncQuoteResult } from "../lib/cnc/cnc-pricing";

interface CncStudioState {
  selectedDesign: CncDesignItem;
  wood: WoodType;
  bit: RouterBitType;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  uploadedModelUrl: string | null;
  uploadedFileName: string | null;
  quote: CncQuoteResult;

  selectDesign: (design: CncDesignItem) => void;
  setWood: (wood: WoodType) => void;
  setBit: (bit: RouterBitType) => void;
  setDimensions: (widthMm: number, heightMm: number, depthMm: number) => void;
  setUploadedModel: (url: string | null, fileName: string | null) => void;
}

const defaultDesign = INITIAL_CNC_DESIGNS[0];

const computeQuote = (
  widthMm: number,
  heightMm: number,
  depthMm: number,
  wood: WoodType,
  bit: RouterBitType,
  basePricePi: number
) =>
  calculateCncQuote({
    widthMm,
    heightMm,
    depthMm,
    wood,
    bit,
    designBasePricePi: basePricePi,
  });

export const useCncStore = create<CncStudioState>((set, get) => ({
  selectedDesign: defaultDesign,
  wood: "beech",
  bit: "ball-nose-6mm",
  widthMm: defaultDesign.widthMm,
  heightMm: defaultDesign.heightMm,
  depthMm: defaultDesign.recommendedDepthMm,
  uploadedModelUrl: null,
  uploadedFileName: null,
  quote: computeQuote(
    defaultDesign.widthMm,
    defaultDesign.heightMm,
    defaultDesign.recommendedDepthMm,
    "beech",
    "ball-nose-6mm",
    defaultDesign.basePricePi
  ),

  selectDesign: (design) => {
    const { wood, bit } = get();
    set({
      selectedDesign: design,
      uploadedModelUrl: null,
      uploadedFileName: null,
      widthMm: design.widthMm,
      heightMm: design.heightMm,
      depthMm: design.recommendedDepthMm,
      quote: computeQuote(
        design.widthMm,
        design.heightMm,
        design.recommendedDepthMm,
        wood,
        bit,
        design.basePricePi
      ),
    });
  },

  setWood: (wood) => {
    const { widthMm, heightMm, depthMm, bit, selectedDesign, uploadedModelUrl } = get();
    const basePrice = uploadedModelUrl ? 0 : selectedDesign.basePricePi;
    set({
      wood,
      quote: computeQuote(widthMm, heightMm, depthMm, wood, bit, basePrice),
    });
  },

  setBit: (bit) => {
    const { widthMm, heightMm, depthMm, wood, selectedDesign, uploadedModelUrl } = get();
    const basePrice = uploadedModelUrl ? 0 : selectedDesign.basePricePi;
    set({
      bit,
      quote: computeQuote(widthMm, heightMm, depthMm, wood, bit, basePrice),
    });
  },

  setDimensions: (widthMm, heightMm, depthMm) => {
    const { wood, bit, selectedDesign, uploadedModelUrl } = get();
    const basePrice = uploadedModelUrl ? 0 : selectedDesign.basePricePi;
    set({
      widthMm,
      heightMm,
      depthMm,
      quote: computeQuote(widthMm, heightMm, depthMm, wood, bit, basePrice),
    });
  },

  setUploadedModel: (url, fileName) => {
    const { widthMm, heightMm, depthMm, wood, bit } = get();
    set({
      uploadedModelUrl: url,
      uploadedFileName: fileName,
      quote: computeQuote(widthMm, heightMm, depthMm, wood, bit, 0),
    });
  },
}));