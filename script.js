// Oppgave 1:
document.getElementById("login").addEventListener("click",
    function () {
        const mittPassord = "qwerty"
        const mittnNavn = "tobias"
 
        const navn = document.getElementById("navn").value;
        const passord = document.getElementById("passord").value;
 
        if (navn == mittnNavn && passord == mittPassord) {
            console.log("Riktig passord og brukernavn");
            alert("Login vellykket");
           
        } else {
            console.log("bla");
            alert("Feil passord eller brukernavn");
        }   
})


document.getElementById("sjekk").addEventListener("click", function(){
    const n1 = Number(document.getElementById("nummer1").value);
    const n2 = Number(document.getElementById("nummer2").value);
    const n3 = Number(document.getElementById("nummer3").value);
        
    const res = (n1 + n2 + n3) / 3

    alert(res)
}) 

// Oppgave 2
document.getElementById("btnTall").addEventListener("click",
    function () {
        const tall1 = Number(document.getElementById("tall1").value);
        const tall2 = Number(document.getElementById("tall2").value);
        const tall3 = Number(document.getElementById("tall3").value);
 
        const gjennomsnitt = (tall1 + tall2 + tall3) / 3;
 
        console.log("Gjennom snittet er: " + gjennomsnitt);
        alert(gjennomsnitt);
})
// Oppgave 3
    const input = document.getElementById("input");
    const option1 = document.getElementById("option1").value;
    const option2 = document.getElementById("option2").value;
 
    function grader() {
        const valg = Number(document.getElementById("valg").value);
        if (valg == option1) {
            document.getElementById("input").placeholder = "Celcius til fahrenheit";
           
        } else if (valg == option2) {
            document.getElementById("input").placeholder = "Fahrenheit til celcius";
        }
    } setInterval(grader, 1000);
   
 
document.getElementById("btnGrader").addEventListener("click",
    function () {
        const input = Number(document.getElementById("input").value);
        const readonly = Number(document.getElementById("readonly"));
        const valg = Number(document.getElementById("valg").value);
 
        const option1 = Number(document.getElementById("option1").value);
        const option2 = Number(document.getElementById("option2").value);
   
        const fahrenheit = input * (9/5) + 32;
        const celcius = (input - 32) * 5/9;
 
            if (valg == option1) {
                alert(fahrenheit + "°F")
            } else if (valg == option2) {
                alert(celcius + "℃")
            }
   
        console.log(valg);
})
// Oppgave 4
 
 
document.getElementById("btnLoop").addEventListener("click",
    function () {
        let sum = 0;
        const inputLoop = Number(document.getElementById("inputLoop").value);
 
        for (let i = 0; i <= inputLoop; i++) {
            sum += i;
        }
    alert(sum);
})

// Oppgave 5
 
 
document.getElementById("btnKarakter").addEventListener("click", 
    function () {
        const inputKarakter = Number(document.getElementById("inputKarakter").value);
 
        if (inputKarakter < 0) {
            alert("STRYK");
        } else if (inputKarakter <= 30) {
            alert("Karakter 1");
        } else if (inputKarakter <= 45) {
            alert("Karakter 2");
        } else if (inputKarakter <= 60) {
            alert("Karakter 3");
        } else if (inputKarakter <= 75) {
            alert("Karakter 4");
        } else if (inputKarakter <= 90) {
            alert("Karakter 5");
        } else if (inputKarakter <= 100) {
            alert("Karakter 6");
        } else {
            alert("Karakter " + inputKarakter + " går ikke.")
        }
    }
)
 


