'use strict';

const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');

    const classname = document.body.className;
    console.log('current class name: ' + classname);
});

