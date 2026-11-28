"use client";

import { useEffect } from "react";
import { bootShipTo } from "@/lib/store/shop";

/** On a first visit, preselects the visitor's delivery country (delivery time and duties follow it). */
export function ShipToBoot() {
  useEffect(() => bootShipTo(), []);
  return null;
}
