(function(){
var T={
'Save editor forked by jvrs-0':'Editor save, di-fork oleh jvrs-0',
'Original save editor by':'Editor save asli oleh','Source code':'Kode sumber','License':'Lisensi',
'Back up your save before overwriting it.':'Cadangkan file save Anda sebelum menimpanya.',
'Home':'Beranda','Weapons':'Senjata','Bows':'Busur','Shields':'Perisai','Clothes':'Pakaian','Materials':'Bahan','Food':'Makanan','Other':'Lainnya','Horses':'Kuda','Master editor':'Editor master',
'weapons':'Senjata','bows':'Busur','shields':'Perisai','clothes':'Pakaian','materials':'Bahan','food':'Makanan','other':'Lainnya',
'Close file':'Tutup file','Save changes':'Simpan perubahan','Add item':'Tambah item',
'Stats':'Statistik','Rupees':'Rupee','Gerudo relic remaining uses':'Sisa pemakaian relik Gerudo','Goron relic remaining uses':'Sisa pemakaian relik Goron','Rito relic remaining uses':'Sisa pemakaian relik Rito',
'Motorcycle':'Motor','Playtime':'Waktu bermain','Max. hearts':'Hati maks.','Max. stamina':'Stamina maks.','Scale score':'Skor skala',
'Coordinates':'Koordinat','Current Link coordinates (XYZ)':'Koordinat Link saat ini (XYZ)','Current horse coordinates (XYZ)':'Koordinat kuda saat ini (XYZ)','Map':'Peta',
'Completionism':'Kelengkapan 100%','Korok seeds':'Biji Korok','Get all':'Ambil semua','Add pins to Map':'Tandai di peta','Defeated Hinox':'Hinox dikalahkan','Defeated Talus':'Talus dikalahkan','Defeated Molduga':'Molduga dikalahkan','Defeat all':'Kalahkan semua',
'Hyrule Compendium':'Kompendium Hyrule','Set to stock':'Pakai foto bawaan','Visited locations':'Lokasi dikunjungi','Visit all':'Kunjungi semua','Map Pins':'Pin peta','Clear':'Hapus','Pins to add per click (1-100, nearest first)':'Pin per klik (1-100, terdekat dulu)',
'Untammed horse':'Kuda belum jinak',
'Weapon durability':'Daya tahan senjata','Bow durability':'Daya tahan busur','Shield durability':'Daya tahan perisai',
'Master editor is loading...':'Editor master sedang dimuat...','Filter:':'Filter:','- All -':'- Semua -','Display flag names':'Nama flag tampilan','Defeated enemies':'Musuh dikalahkan','Items':'Item','Get flags':'Flag perolehan','Compendium':'Kompendium','Search hash keys':'Cari kunci hash','Page:':'Halaman:','(unknown)':'(tidak diketahui)',
'-default-':'-bawaan-','Blue':'Biru','Red':'Merah','Yellow':'Kuning','White':'Putih','Black':'Hitam','Purple':'Ungu','Green':'Hijau','Light Blue':'Biru muda','Navy':'Biru dongker','Orange':'Jingga','Peach':'Persik','Crimson':'Merah tua','Light Yellow':'Kuning muda','Brown':'Cokelat','Gray':'Abu-abu','locked color':'warna terkunci',
'(none)':'(tidak ada)',
'or drop it here':'atau seret ke sini','Drop files here':'Seret file ke sini','Do you want to try it out?':'Ingin mencobanya?','Try an example savegame':'Coba contoh save',
'Invalid savegame file':'File save tidak valid','All changes will be lost.':'Semua perubahan akan hilang.',
'Use this tool at your own risk. By using it, you are responsible of any data lost.':'Gunakan alat ini dengan risiko sendiri. Dengan memakainya, Anda bertanggung jawab atas data yang hilang.',
'I understand':'Saya mengerti','Cancel':'Batal','Accept':'OK',
'You can now safely remove all .jpg files under':'Sekarang Anda bisa menghapus semua file .jpg di dalam folder','folder.':'.',
'Unexpected error: can\'t download example savegame':'Error tak terduga: contoh save tidak bisa diunduh',
'Unexpected error: can\'t download hash file':'Error tak terduga: file hash tidak bisa diunduh'
};
var MOD={'Attack up':'Serangan naik','Durability up':'Daya tahan naik','Critical hit up':'Serangan kritis naik','Long throw':'Lemparan jauh','Five-Shot Burst':'Tembakan lima panah','AddZoomRapid':'AddZoomRapid','Quick shot':'Tembakan cepat','Shield surf up':'Seluncur perisai naik','Shield guard up':'Pertahanan perisai naik'};
var ONLY={Weapon:'Khusus senjata',Bow:'Khusus busur',Shield:'Khusus perisai'};
var WHAT={koroks:'Korok',Koroks:'Korok',locations:'lokasi',Locations:'lokasi'};
var R=[
[/^(\d+) hearts?$/,'$1 hati'],
[/^(\d+) wheels?(\+\d\/5)?$/,function(m,n,f){return n+' roda'+(f||'')}],
[/^Horse #(\d)$/,'Kuda #$1'],
[/^Browse (.+)$/,'Pilih $1'],
[/^(?:\((Weapon|Bow|Shield) only\) )?(Attack up|Durability up|Critical hit up|Long throw|Five-Shot Burst|AddZoomRapid|Quick shot|Shield surf up|Shield guard up)( ★)?( \[unused\])?$/,function(m,o,k,star,un){return (o?'('+ONLY[o]+') ':'')+MOD[k]+(star||'')+(un?' [tidak dipakai]':'')}],
[/^(\d+) korok seeds were added$/,'$1 biji Korok ditambahkan'],
[/^(\d+) (Hinox|Talus|Molduga) have been defeated$/,'$1 $2 telah dikalahkan'],
[/^(\d+) unknown locations were visited$/,'$1 lokasi baru dikunjungi'],
[/^(\d+) pics were reseted to stock\.$/,'$1 foto diganti ke bawaan.'],
[/^(\d+) map pins removed$/,'$1 pin peta dihapus'],
[/^(\d+) pins for missing (.+) added to map$/,function(m,n,w){return n+' pin untuk '+(WHAT[w]||w)+' yang belum didapat ditambahkan ke peta'}],
[/^Map pin limit \((\d+)\) reached, clear map pins to add more\.$/,'Batas pin peta ($1) tercapai, hapus pin untuk menambah lagi.']
];
var lang='id';
try{lang=localStorage.getItem('botw-lang')||'id'}catch(e){}
function tr(s){
	if(lang!=='id')return s;
	var k=s.replace(/\s+/g,' ').trim(),v=null;
	if(!k)return s;
	if(Object.prototype.hasOwnProperty.call(T,k))v=T[k];
	else for(var i=0;i<R.length;i++)if(R[i][0].test(k)){v=k.replace(R[i][0],R[i][1]);break}
	return v===null?s:s.match(/^\s*/)[0]+v+s.match(/\s*$/)[0];
}
/* nama item tetap dalam bahasa Inggris seperti di game */
function skip(el){return !el||el.closest('script,style,#lang-switch,[id^="item-name"],optgroup option')}
function swap(o,key,get,set){
	var cur=get(),m=o[key];
	if(!m||(cur!==m.out&&cur!==m.src))m=o[key]={src:cur};
	m.out=tr(m.src);
	if(cur!==m.out)set(m.out);
}
function apply(n){
	if(n.nodeType===3){
		if(!skip(n.parentElement))swap(n,'_t',function(){return n.nodeValue},function(v){n.nodeValue=v});
		return;
	}
	if(n.nodeType!==1||n.closest('script,style,#lang-switch'))return;
	['title','placeholder','label','data-tooltip'].forEach(function(a){
		if(n.getAttribute(a))swap(n,'_a'+a,function(){return n.getAttribute(a)},function(v){n.setAttribute(a,v)});
	});
	for(var c=n.firstChild;c;c=c.nextSibling)apply(c);
}
function setLang(l){
	lang=l;
	try{localStorage.setItem('botw-lang',l)}catch(e){}
	document.documentElement.lang=l;
	document.querySelectorAll('#lang-switch button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.lang===l)});
	apply(document.body);
}
document.querySelectorAll('#lang-switch button').forEach(function(b){b.onclick=function(){setLang(b.dataset.lang)}});
var nativeAlert=window.alert;
window.alert=function(m){nativeAlert.call(window,tr(String(m)))};
new MutationObserver(function(list){
	list.forEach(function(m){
		if(m.type==='childList')m.addedNodes.forEach(apply);
		else apply(m.target);
	});
}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','label','data-tooltip']});
window.addEventListener('load',function(){document.body.appendChild(document.getElementById('credit'));setLang(lang)});
setLang(lang);
})();
