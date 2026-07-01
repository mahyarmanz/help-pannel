function calculate() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("operation").value;ko
  let result;

  if (isNaN(num1) || isNaN(num2)) {
    result = "لطفاً دو عدد معتبر وارد کنید.";
  } else {
    switch (op) {
      case "add":
        result = num1 + num2;
        break;
      case "subtract":
        result = num1 - num2;
        break;
      case "multiply":
        result = num1 * num2;
        break;
      case "divide":
        result = num2 !== 0 ? num1 / num2 : "تقسیم بر صفر ممکن نیست";
        break;
      default:
        result = "عملیات نامعتبر";
    }
  }

  document.getElementById("result").innerText = "نتیجه: " + result;
}
