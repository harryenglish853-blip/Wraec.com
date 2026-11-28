"use client";

import { useEffect } from "react";
import { bootShipTo } from "@/lib/store/shop";

/** On a first visit, preselects the visitor's delivery country (and so their currency). */
export function ShipToBoot() {
  useEffect(() => bootShipTo(), []);
  return null;
}
