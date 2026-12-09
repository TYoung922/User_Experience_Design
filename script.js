let price = 0;

function btnClick() {
  price = 0;
  let reqFields = {};
  reqFields["numTravelers"] = document.getElementById("numTravelers").value;
  reqFields["duration"] = document.getElementById("numDays").value;
  reqFields["lodging"] = document.getElementById("lodging").value;

  let volcano = document.getElementById("volcano");
  let hangGlide = document.getElementById("glide");
  let snorkel = document.getElementById("snorkel");
  let opt1 = document.getElementById("o1");
  let opt2 = document.getElementById("o2");

  let isMissing = false;

  for (const value of Object.values(reqFields)) {
    if (value === "") {
      isMissing = true;
    }
  }

  if (isMissing) {
    alert("Pleas fill in required fields with a red *");
  } else {
    if (reqFields["lodging"] === "hostel") {
      price += 3 * reqFields["duration"];
    } else if (reqFields["lodging"] === "hotel") {
      price += 5 * reqFields["duration"];
    } else if (reqFields["lodging"] === "bNb") {
      price += 10 * reqFields["duration"];
    } else {
      price += 15 * reqFields["duration"];
    }

    price *= reqFields["numTravelers"];

    if (volcano.checked) {
      price += 10 * reqFields["numTravelers"];
    }

    if (hangGlide.checked) {
      price += 20 * reqFields["numTravelers"];
    }

    if (snorkel.checked) {
      price += 15 * reqFields["numTravelers"];
    }

    if (opt1.checked) {
      price += 1 * reqFields["numTravelers"];
    }

    if (opt2.checked) {
      price += 2 * reqFields["numTravelers"];
    }

    alert(`You booked your trip!\nIt will cost $${price}`);
  }
}
