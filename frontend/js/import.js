async function uploadPDF(){


    const fileInput = document.getElementById("pdfFile");

    const file = fileInput.files[0];


    if(!file){

        alert("Please select PDF file");
        return;

    }



    const formData = new FormData();

    formData.append(
        "pdf",
        file
    );



    document.getElementById("status").innerText =
        "Uploading...";


    document.getElementById("progressBar").style.width =
        "30%";



    try {


        const response = await fetch(
            "https://bjp-voter-backend.onrender.com/api/import/pdf",
            {
                method:"POST",
                body:formData
            }
        );



        document.getElementById("progressBar").style.width =
            "70%";



        const result = await response.json();



        console.log(result);



        if(result.success){


            document.getElementById("status").innerText =
                "Completed";


            document.getElementById("records").innerText =
                result.inserted;



            document.getElementById("progressBar").style.width =
                "100%";


        }
        else{


            document.getElementById("status").innerText =
                "Failed";


        }



    }
    catch(error){


        console.log(error);


        document.getElementById("status").innerText =
            "Server Error";


    }


}