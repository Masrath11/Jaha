var age = 23;
var totalSeats = 100;
var bookedSeats = 60;
function checkAge() {
    if (age > 18) {
        console.log("Eligible for booking");
    } else {
        console.log("Not eligible for booking");
    }
}
function bookSeat() {
    if (age > 18) {
        if (bookedSeats < totalSeats) {
            console.log("Seats are available");
            bookedSeats++;
            console.log("Seat booked successfully");
            console.log("Remaining seats: " + (totalSeats - bookedSeats));
        } else {
            console.log("No seats available");
        }
    }
}
checkAge();
bookSeat();
