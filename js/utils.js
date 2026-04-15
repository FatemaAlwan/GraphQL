function toggleTheme() {
    document.body.classList.toggle('light-theme');
    console.log('text color:', getComputedStyle(document.body).getPropertyValue('--text-color').trim());
}

