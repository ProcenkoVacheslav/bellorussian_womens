const next_button = document.querySelector('.next-button');
const prev_button = document.querySelector('.prev-button');
const start_pouse_button = document.querySelector('.start-stop-button');

const start_auto_button = document.getElementById('start-auto-button');
const start_hand_button = document.getElementById('start-hand-button');
const restart_auto_button = document.getElementById('restart-auto-button');
const restart_hand_button = document.getElementById('restart-hand-button');

const start_menu = document.querySelector('.start-menu');
const restart_menu = document.querySelector('.restart-menu');

const card_holder = document.querySelector('.card-holder');

var cards;

var pause = false;
var auto_play = false;
var block_controll = true;

var current_slide = 0;
var delay = 5000; // 4000 is min

var can_restart = false;
var restart_game = false;

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function slider() {
    for (let i = 0; i < cards.length; i++) {
        current_slide = i;

        if (i == 0) {
            cards[i].classList.remove('go-left');
        }
        else {
            cards[i - 1].classList.add('go-right');
            cards[i].classList.remove('go-left');
        }

        await wait(delay);

        while (pause) {
            if (restart_game) {
                break;
            }
            await wait(1000);
        }

        if (restart_game) {
            break;
        }
    }

    if (restart_game) {
        restart_game = false;
        slider();
    }
    else {
        start_pouse_button.innerHTML = '<i class="ri-play-large-fill"></i>';
        pause = true;
        start_pouse_button.classList.add('pause-class');
        cards[cards.length - 1].classList.add('go-right');
        restart_menu.classList.remove('hide-menu');

        await wait(4000);

        auto_play = false;

        for (let i = 0; i < cards.length; i++) {
            cards[i].classList.add('hide-menu');
            cards[i].classList.add('go-left');
            cards[i].classList.remove('go-right');
        }

        await wait(4000);

        block_controll = true;
        can_restart = true;

        current_slide = 0;
    }
}

function generate_cards() {
    for (let i = 0; i < NAMES_LIST.length; i++) {
        const cur_person = NAMES_LIST[i];

        const new_card = document.createElement('div');
        new_card.classList.add('anim-card');
        new_card.classList.add('go-left');

        new_card.innerHTML = `<div class="anim-card-img"><img src="assets/womens/${cur_person}.jpg" alt="${cur_person}"></div><div class="anim-card-content"><p class="anim-title">${cur_person}</p><div class="anim-hr"></div><p class="anim-text">${BLIT_TEXTS_LIST[cur_person]}</p></div>`
        
        card_holder.appendChild(new_card);
    }

    cards = document.querySelectorAll('.anim-card');
}

function start_anim(auto) {
    auto_play = auto;
    block_controll = false;
    start_menu.classList.add('hide-menu');
    restart_menu.classList.add('hide-menu');

    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.remove('hide-menu');
    }

    if (auto_play) {
        start_pouse_button.innerHTML = '<i class="ri-pause-large-line"></i>';
        pause = false;
        start_pouse_button.classList.remove('pause-class');
        slider();
    }
    else {
        cards[0].classList.remove('go-left');
    }
}

generate_cards();

start_pouse_button.addEventListener('click', () => {
    if (auto_play) {
        if (!pause) {
            start_pouse_button.innerHTML = '<i class="ri-play-large-fill"></i>';
            pause = true;
            start_pouse_button.classList.add('pause-class');
        }
        else {
            start_pouse_button.innerHTML = '<i class="ri-pause-large-line"></i>';
            pause = false;
            start_pouse_button.classList.remove('pause-class');
        }
    }
});

next_button.addEventListener('click', async () => {
    if (!block_controll) {
        
        if (current_slide < cards.length - 1) {
            cards[current_slide].classList.add('go-right');
            cards[current_slide + 1].classList.remove('go-left');
            current_slide++;
        }
        else if (current_slide == cards.length - 1) {
            cards[cards.length - 1].classList.add('go-right');
            restart_menu.classList.remove('hide-menu');

            await wait(4000);

            auto_play = false;

            for (let i = 0; i < cards.length; i++) {
                cards[i].classList.add('hide-menu');
                cards[i].classList.add('go-left');
                cards[i].classList.remove('go-right');
            }

            await wait(4000);

            block_controll = true;
            can_restart = true;

            current_slide = 0;
        }
    }
});

prev_button.addEventListener('click', () => {
    if (!block_controll) {
        if (current_slide > 0) {
            cards[current_slide].classList.add('go-left');
            cards[current_slide - 1].classList.remove('go-right');
            current_slide--;

            if (auto_play) {
                restart_game = true;
            }

        }
    }
})

start_auto_button.addEventListener('click', () => {
    console.log('asdf');
    if (block_controll) {
        start_anim(true);
    }
});

restart_auto_button.addEventListener('click', () => {
    if (block_controll && can_restart) {
        start_anim(true);
    }
});

start_hand_button.addEventListener('click', () => {
    if (block_controll) {
        start_anim(false);
    }
});

restart_hand_button.addEventListener('click', () => {
    if (block_controll && can_restart) {
        start_anim(false);
    }
});
