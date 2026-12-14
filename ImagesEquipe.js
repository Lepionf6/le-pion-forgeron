//chargement des images du dernier événement et de l'avant-dernier évenement
var image1 = new Array();var image2 = new Array();

for (var i = 0; i<4; i++ ) {image1[i] = new Image();}
image1[0].src = "Archives 2026-2027/Tournois/Regionale Ronde 1.jpg";
image1[1].src = "Archives 2026-2027/Tournois/Regionale Ronde 2.jpg";
image1[2].src = "Archives 2026-2027/Tournois/Regionale Ronde 3.jpg";
image1[3].src = "Archives 2026-2027/Tournois/Regionale Ronde 4.jpg";

for (var i = 0; i<3; i++ ) {image2[i] = new Image();}
image2[0].src = "Archives 2026-2027/Tournois/Criterium Ronde 1.jpg";
image2[1].src = "Archives 2026-2027/Tournois/Criterium Ronde 2.jpg";
image2[2].src = "Archives 2026-2027/Tournois/Criterium Ronde 4.jpg";

//duree de changement d'images
delaiImage1 = 3.;var numeroImage1 = 1;
delaiImage2 = 3.;var numeroImage2 = 1;

// variables de pause
var pauseImage1 = false;
var pauseImage2 = false;

//changement des photos des événements
function changePhoto1(photo){
	document.images[9].src = image1[photo].src;
}

function incrementationImage1() {
	if (!pauseImage1) {
		changePhoto1(numeroImage1);
		numeroImage1++;
		if (numeroImage1 == 4) {
			numeroImage1 = 0;
		}
	}
	setTimeout("incrementationImage1()",delaiImage1*1000);
}

function changePhoto2(photo){
        document.images[10].src = image2[photo].src;
}

function incrementationImage2() {
	if (!pauseImage2) {
		changePhoto2(numeroImage2);
		numeroImage2++;
		if (numeroImage2 == 3) {
			numeroImage2 = 0;
		}	
	}
	setTimeout("incrementationImage2()",delaiImage2*1000);
}

// Pause / reprise au passage de la souris
document.images[9].onmouseover = function() {
    pauseImage1 = true;
};

document.images[9].onmouseout = function() {
    pauseImage1 = false;
};

document.images[10].onmouseover = function() {
    pauseImage2 = true;
};

document.images[10].onmouseout = function() {
    pauseImage2 = false;
};

// lancement des diaporamas
setTimeout("incrementationImage1()",delaiImage1*1000);
setTimeout("incrementationImage2()",delaiImage2*1000);

