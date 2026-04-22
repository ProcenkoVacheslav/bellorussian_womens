const main = document.querySelector('main');

const isMobile = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

function checkMobile() {
    if (isMobile) {
        return true;
    } else {
        return false;
    }
}

window.onload = function() {
    if (checkMobile()) {
        main.innerHTML = '<p class="error-text">К сожалению, этот контент доступен только на компьютер или планшете</p>';
    }
    else {
        const script1 = document.createElement('script');
        const script2 = document.createElement('script');

        script1.src = 'js/information/names_list.js';
        script2.src = 'js/presentation_control.js';

        main.appendChild(script1);
        main.appendChild(script2); 
    }
}
