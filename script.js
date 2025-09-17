$(document).ready(function() {
  $("#calculate").click(function() {
    let amount = parseFloat($("#amount").val());
    let room = parseFloat($("#room").val());
    let accessories = parseFloat($("#accessories").val());
    let emergency = parseFloat($("#emergency").val());
    let saving = parseFloat($("#saving").val());

    if (isNaN(amount) || isNaN(room) || isNaN(accessories) || isNaN(emergency) || isNaN(saving)) {
      alert("Please fill all fields with valid numbers!");
      return;
    }

    let totalPercent = room + accessories + emergency + saving;

    if (totalPercent !== 100) {
      alert("Percentages must add up to 100!");
      return;
    }

    let roomValue = (amount * room / 100).toFixed(2);
    let accessoriesValue = (amount * accessories / 100).toFixed(2);
    let emergencyValue = (amount * emergency / 100).toFixed(2);
    let savingValue = (amount * saving / 100).toFixed(2);

    $("#roomValue").text("Rs." + roomValue);
    $("#accessoriesValue").text("Rs." + accessoriesValue);
    $("#emergencyValue").text("Rs." + emergencyValue);
    $("#savingValue").text("Rs." + savingValue);
  });
});
