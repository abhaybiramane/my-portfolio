var form = document.getElementById("contactForm");
form.addEventListener("submit",e =>{
    e.preventDefault();
    fetch(form.action,{
        method: "POST",
        body: new FormData(document.getElementById("contactForm")),
    }).then(
        response => response.json()
    ).then((html) =>{
        alert("Submitted !! Thank you " + document.getElementById('name').value)
        window.location.href = "";
        location.reload();

    });
});
