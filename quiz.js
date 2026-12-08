function getMonthName(num) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (Number.isInteger(num) && num >= 1 && num <= 12) {
    return months[num - 1];
  }

  return "Invalid Month";
}

module.exports = getMonthName; 