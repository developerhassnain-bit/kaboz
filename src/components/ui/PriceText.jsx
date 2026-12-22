import React from "react";

/**
 * Renders a price with AED kept compact and the numeric amount slightly larger than AED.
 */
const PriceText = ({ currency = "AED ", amount }) => (
  <>
    <span className="text-[0.6em] font-semibold tracking-normal">
      {currency}
    </span>
    <span className="text-[0.78em]">{amount}</span>
  </>
);

export default PriceText;
