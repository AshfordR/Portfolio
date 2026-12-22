export function getCompletedYears(startDate, currentDate = new Date()) {
  let years = currentDate.getFullYear() - startDate.getFullYear();
  const beforeAnniversary =
    currentDate.getMonth() < startDate.getMonth() ||
    (currentDate.getMonth() === startDate.getMonth() &&
      currentDate.getDate() < startDate.getDate());

  if (beforeAnniversary) years -= 1;

  return Math.max(0, years);
}
