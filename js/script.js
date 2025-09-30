$(document).ready(function(){

    
	const swiper01 = new Swiper('.swiper1', {
	  // Optional parameters
	  loop: true,
	spaceBetween: 30,
      effect: "fade",
	  //자동 실행
	  autoplay: {
        delay: 500,
     },     
        allowTouchMove: false,
	});
	const swiper02 = new Swiper('.swiper2', {
	  // Optional parameters
	  loop: true,
	spaceBetween: 30,
	  //자동 실행
	  autoplay: {
        delay: 500,
     },     
        allowTouchMove: false,
	});


	// 무한롤링배너
	window.addEventListener('load', () => {
    const list = document.getElementById('rollingList');
    const speed = 1; // 속도 설정 (픽셀/프레임)
    let position = 0;

    // 원본 내용 복제 → 무한 반복용
    list.innerHTML += list.innerHTML;

    function animate() {
      position -= speed;
      if (Math.abs(position) >= list.scrollWidth / 2) {
        position = 0;
      }
      list.style.transform = `translateX(${position}px)`;
      requestAnimationFrame(animate);
    }

    animate();
	});


	// about 인터렉션
	window.addEventListener('scroll', function () {
	const target = document.querySelector('.about_kr');
	const targetPos = target.getBoundingClientRect().top;
	const triggerPoint = window.innerHeight * 0.7; 

	if (targetPos < triggerPoint) {
		target.classList.remove('blur');
	} else {
		target.classList.add('blur');
	}
	});


	window.addEventListener('scroll', function () {
	const target = document.querySelector('.tutorial');
	const targetPos = target.getBoundingClientRect().top;
	const triggerPoint = window.innerHeight * 0.5; 

	if (targetPos < triggerPoint) {
		target.classList.add('tutorial_act');
	} 
	});


	$('.guide_btn').click(function(){
		$('.tutorial').hide();
	});







});