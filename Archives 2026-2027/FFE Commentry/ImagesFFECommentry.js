//chargement des images 
var image1 = new Array();var image2 = new Array();

for (var i = 0; i<4; i++ ) {image1[i] = new Image();}
image1[0].src = "FFE Commentry/Affiche tournoi jeunes.jpg";
image1[1].src = "FFE Commentry/Open jeunes 1.jpg";
image1[2].src = "FFE Commentry/Open jeunes 2.jpg";
image1[3].src = "FFE Commentry/Open jeunes 3.jpg";

for (var i = 0; i<3; i++ ) {image2[i] = new Image();}
image2[0].src = "FFE Commentry/Departementale 1.jpg";
image2[1].src = "FFE Commentry/Departementale 2.jpg";
image2[2].src = "FFE Commentry/Departementale 3.jpg";

//duree de changement d'images
delaiImage1 = 4.;var numeroImage1 = 1;
delaiImage2 = 4.;var numeroImage2 = 1;

// variables de pause
var pauseImage1 = false;
var pauseImage2 = false;

//changement des photos des événements
function changePhoto1(photo){
	document.images[18].src = image1[photo].src;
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
       document.images[19].src = image2[photo].src;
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
document.images[18].onmouseover = function() {
    pauseImage1 = true;
};

document.images[18].onmouseout = function() {
    pauseImage1 = false;
};

document.images[19].onmouseover = function() {
    pauseImage2 = true;
};

document.images[19].onmouseout = function() {
    pauseImage2 = false;
};

// lancement des diaporamas
setTimeout("incrementationImage1()",delaiImage1*1000);
setTimeout("incrementationImage2()",delaiImage2*1000);

