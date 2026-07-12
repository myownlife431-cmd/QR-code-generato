const qrText = document.getElementById("qrText");
const qrImage = document.getElementById("qrImage");
const downloadBtn = document.getElementById("downloadBtn");

function generateQR(){

    if(qrText.value===""){

        alert("Please enter some text or a website URL.");

        return;
    }

    let qrURL =
    "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data="
    + encodeURIComponent(qrText.value);

    qrImage.src = qrURL;

    qrImage.style.display="block";

    downloadBtn.href = qrURL;
}