const womens_block = document.getElementById('womens_block');

function get_class(value) {
    if (value % 3 == 0) {
        return 'first-women-block';
    }
    else if (value % 2 != 0) {
        return 'second-women-block';
    }
    else if (value % 2 == 0) {
        return 'third-women-block';
    }
}

for (let i = 0; i < NAMES_LIST.length; i++) {
    const cur_person = NAMES_LIST[i]

    const new_block = document.createElement('div');
    const new_text_block = document.createElement('div');
    const new_data_block = document.createElement('div');
    const new_img_block = document.createElement('div');

    const title_block = document.createElement('div');
    const content_block = document.createElement('div');

    title_block.classList.add('women-title-block');
    content_block.classList.add('women-content-block');

    title_block.innerHTML = `<p>${cur_person}</p>`;
    content_block.innerHTML = `<p>${BLIT_TEXTS_LIST[cur_person]}</p>`;

    new_text_block.appendChild(title_block);
    new_text_block.appendChild(content_block);

    new_block.classList.add('women-block');
    new_img_block.classList.add('women-img-block');
    new_text_block.classList.add('women-text-block');
    new_data_block.classList.add('women-data-block')

    new_text_block.classList.add(get_class(i));

    if (DATAS_LIST[cur_person] != null) {
        new_data_block.innerHTML = `<p>${DATAS_LIST[cur_person]}</p><div class="for-border"></div>`
    }
    else {
        new_data_block.innerHTML = `<div class="for-only-border"></div>`
    }

    const img = document.createElement('img');
    img.src = `assets/womens/${cur_person}.jpg`;

    new_img_block.appendChild(img);

    if (i % 2 != 0) {
        img.classList.add('uncount-women-img');
        new_text_block.classList.add('uncount-women-block');
        new_block.appendChild(new_text_block);
        new_block.appendChild(new_img_block); 
    }
    else {
        img.classList.add('count-women-img');
        new_text_block.classList.add('count-women-block');
        new_block.appendChild(new_img_block); 
        new_block.appendChild(new_text_block);    
    }
    
    new_block.appendChild(new_data_block);

    womens_block.appendChild(new_block)
}
