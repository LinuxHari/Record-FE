export const fileSizeFormatter = (size: number) => {
  const ONE_KB = 1024;
  const ONE_MB = 1024 * 1024;

  if (size < ONE_KB) return size + "B";
  else if (size < ONE_MB) return (size / ONE_KB).toFixed(2) + "KB";
  else return (size / ONE_MB).toFixed(2) + "MB";
};

export const dateFormatter = (date: string) => {
  const formatter = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return formatter.format(new Date(date));
};