function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  const calcDateInput = document.getElementById("calcDate").value;
  const unit = document.getElementById("unit").value;
  const resultDiv = document.getElementById("result");
  const nextBirthdayDiv = document.getElementById("nextBirthday");

  // Input Validation
  if (!dobInput || !calcDateInput) {
    resultDiv.innerText = "⚠️ Please select both dates.";
    nextBirthdayDiv.innerText = "";
    return;
  }

  const dob = new Date(dobInput);
  const calcDate = new Date(calcDateInput);

  if (dob > calcDate) {
    resultDiv.innerText = "⚠️ DOB cannot be after the calculation date!";
    nextBirthdayDiv.innerText = "";
    return;
  }

  // Difference in milliseconds
  const diffMs = calcDate - dob;

  let resultValue;
  switch (unit) {
    case "years":
      resultValue = diffMs / (1000 * 60 * 60 * 24 * 365.25);
      break;
    case "months":
      resultValue = diffMs / (1000 * 60 * 60 * 24 * 30.44);
      break;
    case "days":
      resultValue = diffMs / (1000 * 60 * 60 * 24);
      break;
    case "hours":
      resultValue = diffMs / (1000 * 60 * 60);
      break;
    case "minutes":
      resultValue = diffMs / (1000 * 60);
      break;
    case "seconds":
      resultValue = diffMs / 1000;
      break;
  }

  // Show age in chosen unit
  resultDiv.innerText = `= ${resultValue.toFixed(2)} ${unit}`;

  // Next birthday calculation 🎂
  let nextBirthday = new Date(calcDate.getFullYear(), dob.getMonth(), dob.getDate());

  // If birthday already passed in that year → next year
  if (nextBirthday < calcDate) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }

  const timeToNextBdayMs = nextBirthday - calcDate;

  const days = Math.floor(timeToNextBdayMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeToNextBdayMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeToNextBdayMs / (1000 * 60)) % 60);
  const seconds = Math.floor((timeToNextBdayMs / 1000) % 60);

  nextBirthdayDiv.innerText =
    `🎉 Your next birthday is in ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds 🎁`;
}
