const params = new URLSearchParams(window.location.search);

const epic = params.get("epic");

async function loadSlip() {

    if (!epic) {

        alert("EPIC Number Missing");
        return;

    }

    try {

        const response = await fetch(`https://bjp-voter-backend.onrender.com/api/voters/search/${epic}`);

        const result = await response.json();

        if (!result.success) {

            alert("Voter Not Found");
            return;

        }

        const voter = result.data;

        document.getElementById("epic").innerText = voter.epic || "-";
        document.getElementById("name").innerText = voter.name || "-";
        document.getElementById("father").innerText = voter.father_name || "-";
        document.getElementById("house").innerText = voter.house_no || "-";
        document.getElementById("age").innerText = voter.age || "-";
        document.getElementById("gender").innerText = voter.gender || "-";
        document.getElementById("serial").innerText = voter.serial_no || "-";

        // Wait for logo and fonts to render
        setTimeout(() => {

            window.print();

        }, 500);

    }
    catch (err) {

        console.error(err);

        alert("Server Connection Failed");

    }

}

loadSlip();