const main = document.querySelector('main');

var parser = new UAParser();
var result = parser.getResult();

if (result.device.type === 'mobile') {
    console.log('mobile')

    main.innerHTML = '<p class="error-text">К сожалению, этот контент доступен только на компьютер или планшете</p>'
} 
else {
    console.log('comp');
    const script1 = document.createElement('script');
    const script2 = document.createElement('script');

    script1.src = 'js/information/names_list.js';
    script2.src = 'js/presentation_control.js';
}