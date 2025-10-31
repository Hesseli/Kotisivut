//Tämän functio tarkistaa onko vaaditut kentät täytetty ja tarvittaessa lähettää alertin "täytä tähdellä merkityt kentät" (JS)

function validateForm() {
  var x = document.forms["myForm"]["nimi"].value;
  var y = document.forms["myForm"]["puhelin"].value;
  var z = document.forms["myForm"]["sposti"].value;
  var a = document.forms["myForm"]["aihe"].value;
  var b = document.forms["myForm"]["viesti"].value;
  if (x == "" || y == "" || z == "" || a == "" || b == "") {
    alert("Täytä tähdellä merkityt kentät");
    return false;
  } else {
    alert('Viesti vastaanotettu, vastaamme sinulle mahdollisimman pian');
    return true;
  }
}