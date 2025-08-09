function expandSearch(input) {
   $(input).css("width","300px");
}
function shrinkSearch(input){
   $(input).removeAttr("style");

}
function checkIn(location) {
    document.getElementById('attendance-info').textContent = `Checked in from ${location} at ${new Date().toLocaleTimeString()}`;
}

function checkOut() {
    document.getElementById('attendance-info').textContent = `Checked out at ${new Date().toLocaleTimeString()}`;
}

function toggleNotifications() {
    const panel = document.getElementById('notifications');
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
}

function toggleAppsDrawer() {
    const drawer = document.getElementById('apps-drawer');
    drawer.style.display = drawer.style.display === 'block' ? 'none' : 'block';
}

function loadApps() {
    const apps = [
        { name: 'Facebook', icon: 'fa-brands fa-facebook', link: '#', category: 'Social' },
        { name: 'Google', icon: 'fa-brands fa-google', link: '#', category: 'Tools' },
        { name: 'Apple', icon: 'fa-brands fa-apple', link: '#', category: 'Tools' },
        { name: 'Github', icon: 'fa-brands fa-github', link: '#', category: 'Tools' },
        { name: 'YouTube', icon: 'fa-brands fa-youtube', link: '#', category: 'Tools' },
        { name: 'Twitter', icon: 'fa-brands fa-twitter', link: '#', category: 'Social' },
        { name: 'Facebook', icon: 'fa-brands fa-facebook', link: '#', category: 'Social' },
        { name: 'Google', icon: 'fa-brands fa-google', link: '#', category: 'Tools' },
        { name: 'Apple', icon: 'fa-brands fa-apple', link: '#', category: 'Tools' },
        { name: 'Github', icon: 'fa-brands fa-github', link: '#', category: 'Tools' },
        { name: 'YouTube', icon: 'fa-brands fa-youtube', link: '#', category: 'Tools' },
        { name: 'Twitter', icon: 'fa-brands fa-twitter', link: '#', category: 'Social' }
    ];
    const gallery = document.getElementById('app-gallery');
    gallery.innerHTML = apps.map(app => `<a href="${app.link}"><i class="${app.icon}"></i><span>${app.name}</span></a>`).join('');
}

function loadGallery() {
    const images = [
        { src: 'img/pic1.jpg', link: '#' },
        { src: 'img/pic2.jpg', link: '#' },
        { src: 'img/pic7.jpg', link: '#' },
        { src: 'img/pic6.jpg', link: '#' },
        { src: 'img/pic4.jpg', link: '#' },
        { src: 'img/pic5.jpg', link: '#' },
        { src: 'img/pic3.jpg', link: '#' }
    ];
    const container = document.getElementById('image-carousel');
    container.innerHTML = images.map(img => `<a href="${img.link}"><img src="${img.src}" /></a>`).join('');
    initGallery(container);
}

function loadNotifications() {
    const notifications = [
        { text: 'Meeting at 3 PM', urgent: true },
        { text: 'Lunch with HR', urgent: false }
    ];
    const list = document.getElementById('notification-list');
    list.innerHTML = notifications.map(n => `<div class="${n.urgent ? 'urgent' : ''}"><i class="fas fa-exclamation-circle"></i> ${n.text}</div>`).join('');
    initGallery(list);

}

window.onload = () => {
    loadApps();
    loadGallery();
    loadNotifications();
}