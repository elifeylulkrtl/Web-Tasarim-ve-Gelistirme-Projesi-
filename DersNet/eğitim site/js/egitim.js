// Bütün eğitim sayfaları bu dosyayı kullanır.
// kod değişkeni her eğitim sayfasının içinde yazılıdır.
// localStorage: tarayıcıda küçük bilgiler saklar. setItem yazar, getItem okur.

var kutular = document.getElementsByClassName("ders");

// Öğrenci daha önce kaydolduysa dersleri aç
if (localStorage.getItem("giris") == "evet" && localStorage.getItem(kod) != null) {
	dersleriAc();
}

function kaydol() {
	if (localStorage.getItem("giris") != "evet") {
		document.getElementById("uyari").innerHTML = "Önce <a href='giris.html'>giriş yapmalısınız</a>.";
	}
	else {
		localStorage.setItem(kod, 0);      // yüzde 0 ile başla
		dersleriAc();
		alert("Kaydınız yapıldı. İyi dersler!");
	}
}

function dersleriAc() {
	document.getElementById("dersler").style.display = "block";
	document.getElementById("kayitDugme").style.display = "none";

	// Daha önce tamamlanan dersleri işaretle
	for (var i = 0; i < kutular.length; i++) {
		if (localStorage.getItem(kod + i) == "tamam") {
			kutular[i].checked = true;
		}
	}
	yuzdeGoster(localStorage.getItem(kod));
}

function ilerlemeKaydet() {
	var sayac = 0;

	for (var i = 0; i < kutular.length; i++) {
		if (kutular[i].checked) {
			sayac++;
			localStorage.setItem(kod + i, "tamam");
		}
		else {
			localStorage.setItem(kod + i, "yok");
		}
	}

	var yuzde = sayac * 100 / kutular.length;
	localStorage.setItem(kod, yuzde);
	yuzdeGoster(yuzde);

	if (yuzde == 100) {
		alert("Tebrikler! Sertifikanız panelinizde hazır.");
	}
}

function yuzdeGoster(yuzde) {
	document.getElementById("yuzdeYazi").innerHTML = "%" + yuzde;
	document.getElementById("dolu").style.width = yuzde + "%";
}

function favoriEkle() {
	if (localStorage.getItem("giris") != "evet") {
		document.getElementById("uyari").innerHTML = "Önce <a href='giris.html'>giriş yapmalısınız</a>.";
	}
	else {
		localStorage.setItem(kod + "favori", "evet");
		alert("Favorilere eklendi.");
	}
}
