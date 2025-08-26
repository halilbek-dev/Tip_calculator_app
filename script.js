function getValueFromCost(e = 'Enter') {
  const totalCost = document.querySelector('.total-cost') ||
    JSON.parse(localStorage.getItem('item')) || 120;
  const costValue = totalCost.value;

  localStorage.setItem('item', JSON.stringify(costValue));
  if (e.key === 'Enter') {
    totalCost.blur();
    return costValue;
  }

  return costValue;
}

function getNumberOfPeople(a = 'Enter') {
  const peopleNumber = document.querySelector('.people-number-input');
  const peopleNumberValue = peopleNumber.value;
  if (peopleNumberValue <= 0 || peopleNumberValue === '') {
    return;
  };
  if (a.key === 'Enter') {
    test(getValueFromCost(), peopleNumberValue);
    peopleNumber.blur();
    return peopleNumberValue;
  }

  return peopleNumberValue;
}

function setPercent(value) {
  const buttons = document.querySelectorAll(`.js-percent`);
  buttons.forEach((button) => {
    button.classList.remove('tip-percent1');
    button.addEventListener('click', () => {
      button.classList.add('tip-percent1');
    });
  })
  percent = value / 100;
  console.log(`${value}% button is working.`);
}

let percent = 0;
function test(cost, waiter) {
  let customInput = document.querySelector('.js-custom')
  customInput = customInput.value;

  if (customInput !== '') {
    percent = (customInput / 100);
  }

  if (customInput < 0 || cost < 0 || waiter < 0) reset();

  const tipAmount = document.querySelector('.tip-person');
  const totalTip = document.querySelector('.total-tip');
  cost = (percent * cost).toFixed(2);
  let perPerson = (cost / waiter).toFixed(2);
  tipAmount.innerHTML = `${perPerson}`;
  totalTip.innerHTML = `${cost}`;
}

function reset() {
  location.reload();
}

setPercent(0);

