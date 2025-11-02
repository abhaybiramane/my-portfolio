
      const scriptURL =                       
      "https://script.google.com/macros/s/AKfycbzmOuXabf8tLrCLOpqoeEBjPt1Y-Y3_4CpQ7f6kjY3IEEq8c0NLaD8f7LzYl1minAYqVA/exec";
      const form = document.forms["contactForm"];
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        var formData = new FormData(form);
        var ex = document.getElementById("ex").checked;
        var age = document.getElementById("age").checked;

        if (age) {
          formData.append("age", "Yes");
        } else {
          formData.append("age", "No");
        }
        if (ex) {
          formData.append("ex", "Yes");
        } else {
          formData.append("ex", "No");
        }

        fetch(scriptURL, { method: "POST", body: formData })
          .then((response) => {
            swal("Done", "Submitted Successfully.", "success");
          })
          .catch((error) => {
            swal("Error", "Something went wrong. please try again!", "error");
          });
      });


