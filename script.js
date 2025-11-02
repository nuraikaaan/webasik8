$(document).ready(function () {
  $("#bookingForm").submit(function (e) {
    e.preventDefault();
    const name = $("#name").val();
    const from = $("#from").val();
    const to = $("#to").val();
    const date = $("#date").val();

    if (name && from && to && date) {
      alert(`Booking Successful!\nPassenger: ${name}\nRoute: ${from} → ${to}\nDate: ${date}`);
      window.location.href = "confirmation.html";
    } else {
      alert("Please fill in all required fields.");
    }
  });

  $("#contactForm").submit(function (e) {
    e.preventDefault();
    alert("Message Sent! We will get back to you soon.");
    $(this)[0].reset();
  });

  $(".card").hover(
    function () {
      $(this).css("transform", "translateY(-10px)");
    },
    function () {
      $(this).css("transform", "translateY(0)");
    }
  );

  const currentPage = window.location.pathname.split("/").pop();
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === currentPage) {
      $(this).css("text-decoration", "underline");
    }
  });
});

