import * as Ariakit from "@ariakit/react";
import { useState } from "react";

export default function Example() {
  const [structured, setStructured] = useState(false);
  const overflowPadding = structured
    ? { top: 8, right: 12, bottom: 16, left: 20 }
    : 8;

  return (
    <div>
      <button type="button" onClick={() => setStructured(true)}>
        Use structured padding
      </button>
      <Ariakit.ComboboxProvider>
        <Ariakit.Combobox aria-label="Search" />
        <Ariakit.ComboboxPopover
          alwaysVisible
          overflowPadding={overflowPadding}
          wrapperProps={{ id: "popover-wrapper" }}
        >
          <Ariakit.ComboboxItem value="Apple" />
        </Ariakit.ComboboxPopover>
      </Ariakit.ComboboxProvider>
    </div>
  );
}
