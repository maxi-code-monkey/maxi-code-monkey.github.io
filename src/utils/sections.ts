/** The number shown with a section's title: 01., 02., ... */
export const sectionNumber = (index: number) =>
  `${String(index + 1).padStart(2, '0')}.`;
