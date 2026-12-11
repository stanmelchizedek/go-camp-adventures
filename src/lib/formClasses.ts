// Shared form styles. Every form on the site imports these.
export const fieldClass =
  "mt-2 block w-full rounded-lg border border-bark/20 bg-dust px-4 py-3 text-ink placeholder:text-moss/60 outline-none transition-[border-color,box-shadow,background-color] duration-200 hover:border-bark/40 focus:border-terracotta focus:bg-white/60 focus:ring-4 focus:ring-terracotta/15";

export const labelClass = "block text-sm font-medium text-ink";

export const optionalClass = "font-normal text-moss";

// Radio and checkbox pills: the input is `peer sr-only`, this styles the visible span
export const pillClass =
  "inline-flex cursor-pointer select-none items-center rounded-full border border-bark/25 bg-dust/60 px-4 py-1.5 text-sm font-medium transition-colors duration-200 hover:border-terracotta hover:text-terracotta peer-checked:border-bark peer-checked:bg-bark peer-checked:text-dust peer-checked:hover:text-dust peer-focus-visible:ring-2 peer-focus-visible:ring-terracotta/60 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-dust";