$(document).ready(function() {
    
    // 1. Dynamic Greeting (JavaScript)
    const hours = new Date().getHours();
    let msg = hours < 12 ? "Good Morning!" : hours < 18 ? "Good Afternoon!" : "Good Evening!";
    $("#greeting").text(msg + " Welcome to our digital campus.");

    // 2. Under Construction Logic (jQuery)
    $(".construct-link").on("click", function(e) {
        e.preventDefault();
        const name = $(this).text();
        $("#status-message")
            .stop(true, true)
            .text(`The ${name} section is currently UNDER CONSTRUCTION.`)
            .fadeIn(400)
            .delay(2500)
            .fadeOut(400);
    });

    // 3. Dark Mode Toggle
    $("#theme-toggle").on("click", function() {
        $("body").toggleClass("dark-theme");
        $(this).text($("body").hasClass("dark-theme") ? "Light Mode" : "Dark Mode");
    });

    // 4. Form and Table Hover
   $("#enrollmentForm").on("submit", function(e) {
    e.preventDefault();
    const studentName = $("#studentName").val().trim();
    const feedback = $("#feedback");

    if (studentName.length < 3) {
        feedback.text("Please enter a valid full name (at least 3 characters).")
                .css("color", "red")
                .fadeIn();
        $("#studentName").css("border", "2px solid red");
    } else {
        feedback.text(`Success! Thank you, ${studentName}.`)
                .css("color", "green")
                .fadeIn();
        $("#studentName").css("border", "1px solid #ccc");
        this.reset(); // Clear form on success
    }
});

    $("tr").hover(
        function() { $(this).css("background-color", "rgba(0,0,0,0.05)"); },
        function() { $(this).css("background-color", ""); }
    );
});