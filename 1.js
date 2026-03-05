const headertitle = document.getElementById('headertitle');
const headerbtn = document.getElementById('headerbtn1');
const headerbtn2 = document.getElementById('headertbtn2');
const headerh3 = document.getElementById('headerh3');
const headerp = document.getElementById('headerp');
const headerh32 = document.getElementById('headerh32');
const headerp2 = document.getElementById('headerp2');
const headerh33 = document.getElementById('headerh33');
const headerp3 = document.getElementById('headerp3');
const headertitle1 = document.getElementById('headertitle1');
const headerinfo = document.getElementById('headerinfo');
const headerinfo1 = document.getElementById('headerinfo1');
const btns = document.querySelectorAll('.header__btns-link');
btns.forEach(btn => {
	btn.addEventListener('click', () => {
		btns.forEach(btn => {
			btn.classList.remove('active');
			headerinfo1.classList.remove('active');
		});
		headerinfo.classList.add('active');
		btn.classList.add('active');
	});
});
