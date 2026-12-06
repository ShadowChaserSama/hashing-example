let btn = document.getElementById('btn');
let check_btn = document.getElementById('check');
let res = document.getElementById('result');
let res_check = document.getElementById('check-result');
let check_input = document.getElementById('check_pass');

let letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890!#@'
let check = ''

function Encode(password){
	let pos = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

	let encode = '';

	for(let i = 0; i < password.length; i++){
		if (password[i] == '!' || password[i] == '#' || password[i] == '@'){
			encode += String(9)
		} else
		if(!isNaN(password[i])){
			encode += password[i]
		} else {
			encode += String(pos.indexOf(password[i].toUpperCase()) + 1)
		}
	}

	let num = Math.floor(encode.length / 2);
	const part1 = Number(encode.slice(0, num));
  	const part2 = Number(encode.slice(num));

	return part1 * part2
}

btn.addEventListener('click', e => {
	let password = ''
	for(let i = 0; i < 16; i++){
		password += letters[Math.floor(Math.random() * (letters.length))]
	}

	check = Encode(password)
	alert(password)
	res.innerHTML = check;
})

check_btn.addEventListener('click', e => {
	if (Encode(check_input.value) == check && check_input.value !== ''){
		res_check.style.color = 'lime';
		res_check.innerHTML = 'Correct Password!'
	} else {
		res_check.style.color = 'orangered';
		res_check.innerHTML = 'Incorrect Password!'
	}
})
