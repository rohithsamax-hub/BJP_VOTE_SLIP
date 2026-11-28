function searchVoter() {


    const epic = document
        .getElementById("epicInput")
        .value
        .trim();



    if (!epic) {

        alert("Enter EPIC Number");
        return;

    }



    window.location.href =
        `voter.html?epic=${epic}`;


}