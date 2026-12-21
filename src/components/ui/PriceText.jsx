import React from "react";

/**
 * Renders a price with a slightly smaller overall scale and smaller currency prefix (e.g. AED).
 */
const PriceText = ({ currency = "AED ", amount }) => (
  <span className="text-[0.9em]">
    <span className="text-[0.66em] font-semibold tracking-normal">
      {currency}
    </span>
    {amount}
  </span>
);

export default PriceText;
