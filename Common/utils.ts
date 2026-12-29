export const handleFieldChange = (
  key: string,
  value: string | File | null,
  setFormData: (e) => void,
) => {
  setFormData((e) => ({
    ...e,
    [key]: value,
  }));
};

export function formatDuration(seconds: number): string {
 const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  // PadStart se 2 digits bana dete hain
  const formattedMins = String(mins).padStart(2, '0');
  const formattedSecs = String(secs).padStart(2, '0');
  return `${formattedMins}:${formattedSecs}`;
}
